// One-time setup of the clinic tables in the SAME Neon database the shop uses.
//   npm run db:clinic
// Safe to run again: it does nothing if the clinic tables already exist.
import fs from 'node:fs'
import pg from 'pg'

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Fill in .env first.')
  process.exit(1)
}
const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()

try {
  const has = async (table) =>
    (await client.query(`SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = $1`, [table])).rowCount > 0

  if (await has('patients')) {
    console.log('Clinic tables already exist - nothing to do.')
  } else {
    await client.query('BEGIN')

    // An older version of the shop created its own "users" table (column "id"). The clinic system needs the
    // name "users" (column "uid"), so the shop table is renamed to shop_customers first. Orders keep working.
    const oldShopUsers = await client.query(
      `SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'users' AND column_name = 'id'`,
    )
    if (oldShopUsers.rowCount && !(await has('shop_customers'))) {
      await client.query('ALTER TABLE users RENAME TO shop_customers')
      await client.query('ALTER INDEX IF EXISTS users_pkey RENAME TO shop_customers_pkey')
      console.log('Renamed the old shop "users" table to "shop_customers".')
    }

    const sql = fs.readFileSync(new URL('../db/clinic-baseline.sql', import.meta.url), 'utf8')
    const statements = sql.split('--> statement-breakpoint').map((s) => s.trim()).filter(Boolean)
    for (const s of statements) await client.query(s)
    await client.query('COMMIT')
    console.log(`Clinic tables created (${statements.length} statements).`)
  }
} catch (e) {
  await client.query('ROLLBACK').catch(() => {})
  console.error('Setup failed, nothing was changed:', e.message)
  process.exitCode = 1
} finally {
  await client.end()
}
