import { db } from './db.js'

/**
 * DEMO MODE - for showing the app on your own computer WITHOUT Clerk.
 * The login screen lists demo people; picking one logs you in with no password.
 *
 * It switches itself OFF on Vercel / production, so a demo flag can never open up a live site.
 * Turn it on only in your local .env:  DEMO_MODE=true  and  VITE_DEMO_MODE=true
 */
export const DEMO_ENABLED = process.env.DEMO_MODE === 'true' && !process.env.VERCEL && process.env.NODE_ENV !== 'production'
export const DEMO_NOTE = 'DEMO MODE: no password needed - pick this person on the login screen'

if (process.env.DEMO_MODE === 'true' && !DEMO_ENABLED) {
  console.error('DEMO_MODE is ignored because this looks like a live / production environment.')
} else if (DEMO_ENABLED) {
  console.warn('*** DEMO MODE IS ON: anyone who can reach this server can log in as any demo user. Local use only. ***')
}

const FIXED = {
  demo_customer: { id: 'demo_customer', name: 'Demo Customer', email: 'demo-customer@example.com', phone: '', role: 'CUSTOMER', clinicIds: [], primaryClinicId: null },
  demo_shop_admin: { id: 'demo_shop_admin', name: 'Demo Shop Admin', email: 'demo-shop@example.com', phone: '', role: 'SHOP_ADMIN', clinicIds: [], primaryClinicId: null },
}
const ID_RE = /^demo_[a-z0-9_]{1,40}$/
const ORDER = ['CUSTOMER', 'SHOP_ADMIN', 'SUPER_ADMIN', 'CLINIC_ADMIN', 'GENERAL_DOCTOR', 'ASSISTANT_DOCTOR', 'RECEPTIONIST']

const fromRow = (r) => ({
  id: r.uid, name: r.name, email: r.email, phone: r.phone || '', role: r.role,
  clinicIds: r.clinic_ids || [], primaryClinicId: r.primary_clinic_id || (r.clinic_ids || [])[0] || null,
})

/** The header "X-Demo-User: demo_xxx" says who is logged in. Staff must exist (and be active) in the clinic `users` table. */
export async function demoUserFromRequest(req) {
  const id = String(req.headers['x-demo-user'] || '')
  if (!ID_RE.test(id)) return null
  if (FIXED[id]) return FIXED[id]
  const { rows } = await db.query('SELECT uid, name, email, phone, role, primary_clinic_id, clinic_ids, is_active FROM users WHERE uid = $1', [id])
  return rows[0]?.is_active ? fromRow(rows[0]) : null
}

export async function demoUsers() {
  const { rows } = await db.query(
    `SELECT uid, name, email, phone, role, primary_clinic_id, clinic_ids FROM users WHERE uid LIKE 'demo\\_%' AND is_active ORDER BY name`,
  )
  const all = [...Object.values(FIXED), ...rows.map(fromRow)]
  return all
    .map((u) => ({ id: u.id, name: u.name, role: u.role }))
    .sort((a, b) => ORDER.indexOf(a.role) - ORDER.indexOf(b.role))
}
