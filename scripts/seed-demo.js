// Fills a LOCAL database with demo people and sample data so the demo looks real:
//   npm run db:clinic     (once)
//   npm run demo:seed
// Safe to run again. It refuses to touch a database that is not on your own computer.
import pg from 'pg'
import { SCHEMA } from '../server/schema.js'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('DATABASE_URL is missing in .env')
  process.exit(1)
}
if (!/@(localhost|127\.0\.0\.1)(:|\/)/.test(url) && !process.argv.includes('--force')) {
  console.error('Refusing: DATABASE_URL is not a database on this computer. Demo data is for testing only.')
  process.exit(1)
}

const c = new pg.Client({ connectionString: url })
await c.connect()

const nextId = async (key, prefix, pad = 5) => {
  const { rows } = await c.query(
    `INSERT INTO counters (key, value) VALUES ($1, 1) ON CONFLICT (key) DO UPDATE SET value = counters.value + 1 RETURNING value`,
    [key],
  )
  return `${prefix}${String(Number(rows[0].value)).padStart(pad, '0')}`
}

try {
  if (!(await c.query(`SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='patients'`)).rowCount) {
    throw new Error('Clinic tables are missing. Run "npm run db:clinic" first.')
  }
  await c.query(SCHEMA) // shop tables
  await c.query('BEGIN')

  // ---- the demo team (login = pick them on the demo login screen) ----
  const team = [
    ['demo_owner', 'Dr. Ramesh (Owner)', 'SUPER_ADMIN', ['clinic_a', 'clinic_b']],
    ['demo_clinic_admin', 'Kavitha (Clinic admin)', 'CLINIC_ADMIN', ['clinic_a', 'clinic_b']],
    ['demo_doctor', 'Dr. Priya', 'GENERAL_DOCTOR', ['clinic_a']],
    ['demo_receptionist', 'Anitha (Reception)', 'RECEPTIONIST', ['clinic_a']],
  ]
  for (const [uid, name, role, clinics] of team) {
    await c.query(
      `INSERT INTO users (uid, name, email, phone, role, primary_clinic_id, clinic_ids, is_active, created_by)
       VALUES ($1,$2,$3,'',$4,$5,$6,true,'demo seed')
       ON CONFLICT (uid) DO UPDATE SET name = EXCLUDED.name, role = EXCLUDED.role, clinic_ids = EXCLUDED.clinic_ids, is_active = true`,
      [uid, name, `${uid}@demo.example.com`, role, clinics[0], clinics],
    )
  }

  // ---- shop products ----
  if (!(await c.query('SELECT 1 FROM products LIMIT 1')).rowCount) {
    const items = [
      ['Soft Bristle Toothbrush (pack of 3)', 'Gentle on gums, ideal for daily use.', 149, 80, 'Oral care'],
      ['Whitening Toothpaste 150 g', 'Fluoride toothpaste for everyday whitening.', 189, 60, 'Oral care'],
      ['Alcohol-free Mouthwash 500 ml', 'Fresh breath without the burn.', 249, 45, 'Oral care'],
      ['Waxed Dental Floss', 'Glides easily between tight teeth.', 99, 100, 'Oral care'],
      ['Orthodontic Wax', 'Soothes irritation from braces.', 79, 70, 'Braces care'],
      ['Electric Toothbrush', 'Rechargeable, 2-minute timer, 3 modes.', 3499, 15, 'Devices'],
    ]
    for (const [name, description, price, stock, category] of items) {
      await c.query('INSERT INTO products (name, description, price, stock, category) VALUES ($1,$2,$3,$4,$5)', [name, description, price, stock, category])
    }
  }

  // ---- patients ----
  if (!(await c.query('SELECT 1 FROM patients LIMIT 1')).rowCount) {
    const people = [
      ['Ravi Kumar', 'MALE', 34, '9840011101', ['Penicillin']],
      ['Meena Lakshmi', 'FEMALE', 28, '9840011102', []],
      ['Arjun S', 'MALE', 45, '9840011103', []],
      ['Fathima Begum', 'FEMALE', 52, '9840011104', ['Latex']],
      ['Karthik R', 'MALE', 19, '9840011105', []],
    ]
    for (const [name, gender, age, phone, allergies] of people) {
      const id = await nextId('patients', 'P-')
      await c.query(
        `INSERT INTO patients (patient_id, name, gender, age, primary_phone, allergies, language_preference, registered_clinic_id, created_by, updated_by)
         VALUES ($1,$2,$3,$4,$5,$6,'English','clinic_a','demo seed','demo seed')`,
        [id, name, gender, age, phone, allergies],
      )
    }
  }

  // ---- today's visits for the demo doctor ----
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
  const dayStart = new Date(`${today}T00:00:00+05:30`)
  const dayEnd = new Date(dayStart.getTime() + 86_400_000)
  const has = await c.query(`SELECT 1 FROM appointments WHERE doctor_id = 'demo_doctor' AND appointment_date >= $1 AND appointment_date < $2`, [dayStart, dayEnd])
  if (!has.rowCount) {
    const pts = (await c.query('SELECT patient_id, name FROM patients ORDER BY created_at LIMIT 4')).rows
    const plan = [['09:30', 'COMPLETED', 'Scaling'], ['10:00', 'WAITING', 'Root canal - visit 2'], ['10:30', 'CONFIRMED', 'Check-up'], ['11:00', 'SCHEDULED', 'Filling']]
    for (let i = 0; i < Math.min(pts.length, plan.length); i++) {
      const [time, status, procedure] = plan[i]
      const when = new Date(`${today}T${time}:00+05:30`)
      const apptId = await nextId('appointments', 'APT-')
      await c.query(
        `INSERT INTO appointments (appointment_id, patient_id, patient_name, clinic_id, doctor_id, doctor_name, appointment_date,
           duration_minutes, status, is_walk_in, planned_procedures, created_by, updated_by)
         VALUES ($1,$2,$3,'clinic_a','demo_doctor','Dr. Priya',$4,30,$5,false,$6,'demo seed','demo seed')`,
        [apptId, pts[i].patient_id, pts[i].name, when, status, procedure],
      )
      await c.query('INSERT INTO appointment_slots (slot_key, doctor_id, appointment_id) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING',
        [`demo_doctor_${today.replace(/-/g, '')}_${time.replace(':', '')}`, 'demo_doctor', apptId])
    }
  }

  await c.query('COMMIT')
  console.log('Demo data ready: 4 team members, 6 products, 5 patients, 4 visits today.')
} catch (e) {
  await c.query('ROLLBACK').catch(() => {})
  console.error('Seed failed, nothing was changed:', e.message)
  process.exitCode = 1
} finally {
  await c.end()
}
