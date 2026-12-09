import { ensureSchema, db } from './db.js'
import * as orders from './orders.js'
import * as products from './products.js'
import * as clinic from './clinic.js'
import * as clinical from './clinical.js'
import * as lists from './lists.js'
import * as files from './files.js'
import { createImageUpload } from './r2.js'
import { verifyWebhookSignature } from './razorpay.js'
import { allowed } from './roles.js'
import { DEMO_ENABLED, demoUsers } from './demo.js'
import { ApiError } from './util.js'
import { createAppTicket } from './auth.js'

/**
 * The whole REST API in one place.
 *   access: 'public'        anybody
 *           'user'          any logged-in, active account
 *           'customer'      normal customers only (staff / admins cannot place shop orders)
 *           'shop_admin'    Shop Admin (+ Super Admin)
 *           'clinic_staff'  doctors, receptionists, clinic admins (+ Super Admin)
 *           'clinic_admin'  Clinic Admin (+ Super Admin)
 * The role check happens HERE, on the server, for every call - the app only hides buttons for convenience.
 */
const created = async (promise) => ({ __status: 201, data: await promise })

const routes = [
  ['GET', /^\/api\/health$/, 'public', async () => ({ status: 'ok' })],

  ['GET', /^\/api\/demo\/users$/, 'public', async () => {
    if (!DEMO_ENABLED) throw new ApiError(404, 'Not found')
    return { users: await demoUsers() }
  }],

  ['GET', /^\/api\/auth\/me$/, 'user', async ({ user }) => {
    let phone = user.phone
    if (user.role === 'CUSTOMER' || user.role === 'SHOP_ADMIN') {
      const { rows } = await db.query(
        `INSERT INTO shop_customers (id, name, email, phone) VALUES ($1,$2,$3,$4)
         ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, email = EXCLUDED.email,
           phone = COALESCE(NULLIF(EXCLUDED.phone, ''), shop_customers.phone)
         RETURNING phone`,
        [user.id, user.name, user.email, user.phone],
      )
      phone = rows[0].phone
    }
    return {
      id: user.id, name: user.name, email: user.email, phone,
      role: user.role, clinicIds: user.clinicIds, primaryClinicId: user.primaryClinicId,
    }
  }],

  // After Google login in Chrome: gives the Android app a short one-time ticket so it can sign in too
  ['POST', /^\/api\/auth\/app-ticket$/, 'user', async ({ user }) => {
    if (user.role === 'DISABLED') throw new ApiError(403, 'Access denied')
    return { ticket: await createAppTicket(user.id) }
  }],

  // ---------------- shop (customers) ----------------
  ['GET', /^\/api\/products$/, 'public', ({ query }) => products.listProducts(query)],
  ['GET', /^\/api\/products\/categories$/, 'public', () => products.listCategories()],
  ['GET', /^\/api\/products\/([^/]+)$/, 'public', ({ m }) => products.getProduct(m[1])],

  ['POST', /^\/api\/orders$/, 'customer', ({ user, body }) => orders.createOrder(user, body)],
  ['GET', /^\/api\/orders$/, 'customer', ({ user }) => orders.myOrders(user)],
  ['GET', /^\/api\/orders\/([^/]+)$/, 'customer', ({ user, m }) => orders.myOrder(user, m[1])],
  ['POST', /^\/api\/orders\/([^/]+)\/pay$/, 'customer', ({ user, m }) => orders.paymentInfo(user, m[1])],
  ['POST', /^\/api\/orders\/([^/]+)\/verify-payment$/, 'customer', ({ user, m, body }) => orders.verifyPayment(user, m[1], body)],

  // ---------------- shop admin ----------------
  ['GET', /^\/api\/admin\/stats$/, 'shop_admin', () => orders.adminStats()],
  ['GET', /^\/api\/admin\/orders$/, 'shop_admin', ({ query }) => orders.adminList(query.status || undefined)],
  ['PUT', /^\/api\/admin\/orders\/([^/]+)\/status$/, 'shop_admin', ({ m, body }) => orders.adminUpdateStatus(m[1], body)],
  ['GET', /^\/api\/admin\/products$/, 'shop_admin', () => products.listProducts()],
  ['POST', /^\/api\/admin\/products$/, 'shop_admin', ({ body }) => created(products.createProduct(body))],
  ['PUT', /^\/api\/admin\/products\/([^/]+)$/, 'shop_admin', ({ m, body }) => products.updateProduct(m[1], body)],
  ['DELETE', /^\/api\/admin\/products\/([^/]+)$/, 'shop_admin', async ({ m }) => {
    await products.deleteProduct(m[1])
    return { __status: 204 }
  }],
  ['POST', /^\/api\/admin\/uploads\/image$/, 'shop_admin', ({ body }) =>
    createImageUpload({ contentType: body?.contentType, size: Number(body?.size) })],

  // ---------------- clinic: all staff ----------------
  ['GET', /^\/api\/clinic\/info$/, 'clinic_staff', ({ user }) => clinic.info(user)],
  ['GET', /^\/api\/clinic\/summary$/, 'clinic_staff', ({ user, query }) => clinic.summary(user, { query })],
  ['GET', /^\/api\/clinic\/doctors$/, 'clinic_staff', ({ query }) => clinic.doctors({ query })],

  ['GET', /^\/api\/clinic\/patients$/, 'clinic_staff', ({ user, query }) => clinic.patientsList({ user, query })],
  ['POST', /^\/api\/clinic\/patients$/, 'clinic_staff', ({ user, body }) => clinic.patientCreate(user, body)],
  ['GET', /^\/api\/clinic\/patients\/([^/]+)$/, 'clinic_staff', ({ user, m }) => clinic.patientGet(user, m[1])],

  ['GET', /^\/api\/clinic\/appointments$/, 'clinic_staff', ({ query }) => clinic.appointmentsList({ query })],
  ['POST', /^\/api\/clinic\/appointments$/, 'clinic_staff', ({ user, body }) => clinic.appointmentCreate(user, body)],
  ['PUT', /^\/api\/clinic\/appointments\/([^/]+)\/status$/, 'clinic_staff', ({ user, m, body }) => clinic.appointmentStatus(user, m[1], body)],

  ['GET', /^\/api\/clinic\/attendance\/today$/, 'clinic_staff', ({ user }) => clinic.attendanceToday(user)],
  ['POST', /^\/api\/clinic\/attendance\/clock$/, 'clinic_staff', ({ user, body }) => clinic.attendanceClock(user, body)],

  ['GET', /^\/api\/clinic\/leaves$/, 'clinic_staff', ({ user, query }) => clinic.leavesList(user, { query })],
  ['POST', /^\/api\/clinic\/leaves$/, 'clinic_staff', ({ user, body }) => clinic.leaveCreate(user, body)],
  ['PUT', /^\/api\/clinic\/leaves\/([^/]+)\/cancel$/, 'clinic_staff', ({ user, m }) => clinic.leaveCancel(user, m[1])],

  // ---------------- clinic: clinical record (Phase 2). Doctors / admins write, receptionists read ----------------
  ['PATCH', /^\/api\/clinic\/patients\/([^/]+)$/, 'clinic_staff', ({ user, m, body }) => clinical.patientUpdate(user, m[1], body)],

  ['GET', /^\/api\/clinic\/patients\/([^/]+)\/notes$/, 'clinic_staff', ({ m }) => clinical.notesList(m[1])],
  ['POST', /^\/api\/clinic\/patients\/([^/]+)\/notes$/, 'clinical', ({ user, m, body }) => clinical.noteCreate(user, m[1], body)],
  ['PUT', /^\/api\/clinic\/notes\/([^/]+)$/, 'clinical', ({ user, m, body }) => clinical.noteUpdate(user, m[1], body)],
  ['DELETE', /^\/api\/clinic\/notes\/([^/]+)$/, 'clinical', ({ m }) => clinical.noteDelete(m[1])],

  ['GET', /^\/api\/clinic\/note-lookups$/, 'clinic_staff', ({ query }) => clinical.lookupsList({ query })],
  ['POST', /^\/api\/clinic\/note-lookups$/, 'clinic_staff', ({ user, body }) => clinical.lookupCreate(user, body)],
  ['GET', /^\/api\/clinic\/drugs$/, 'clinic_staff', ({ query }) => clinical.drugsList({ query })],
  ['POST', /^\/api\/clinic\/drugs$/, 'clinical', ({ user, body }) => clinical.drugCreate(user, body)],

  ['GET', /^\/api\/clinic\/patients\/([^/]+)\/prescriptions$/, 'clinic_staff', ({ m }) => clinical.rxList(m[1])],
  ['POST', /^\/api\/clinic\/patients\/([^/]+)\/prescriptions$/, 'clinical', ({ user, m, body }) => clinical.rxCreate(user, m[1], body)],
  ['PUT', /^\/api\/clinic\/prescriptions\/([^/]+)$/, 'clinical', ({ user, m, body }) => clinical.rxUpdate(user, m[1], body)],
  ['DELETE', /^\/api\/clinic\/prescriptions\/([^/]+)$/, 'super_admin', ({ m }) => clinical.rxDelete(m[1])],

  ['GET', /^\/api\/clinic\/prescription-templates$/, 'clinic_staff', ({ query }) => clinical.templatesList({ query })],
  ['POST', /^\/api\/clinic\/prescription-templates$/, 'clinical', ({ user, body }) => clinical.templateCreate(user, body)],
  ['DELETE', /^\/api\/clinic\/prescription-templates\/([^/]+)$/, 'clinical', ({ user, m }) => clinical.templateDelete(user, m[1])],

  ['GET', /^\/api\/clinic\/patients\/([^/]+)\/visits$/, 'clinic_staff', ({ m }) => clinical.visitsList(m[1])],
  ['GET', /^\/api\/clinic\/visits\/([^/]+)$/, 'clinic_staff', ({ m }) => clinical.visitGet(m[1])],
  ['POST', /^\/api\/clinic\/visits$/, 'clinical', ({ user, body }) => clinical.visitCreate(user, body)],
  ['PUT', /^\/api\/clinic\/visits\/([^/]+)$/, 'clinical', ({ user, m, body }) => clinical.visitUpdate(user, m[1], body)],

  // ---------------- clinic: patient files and X-rays ----------------
  ['GET', /^\/api\/clinic\/patients\/([^/]+)\/files$/, 'clinic_staff', ({ m }) => files.filesList(m[1])],
  ['POST', /^\/api\/clinic\/patients\/([^/]+)\/files\/presign$/, 'clinic_staff', ({ user, m, body }) => files.filePresign(user, m[1], body)],
  ['POST', /^\/api\/clinic\/patients\/([^/]+)\/files$/, 'clinic_staff', ({ user, m, body }) => files.fileRegister(user, m[1], body)],
  ['GET', /^\/api\/clinic\/files\/([^/]+)\/url$/, 'clinic_staff', ({ m }) => files.fileUrl(m[1])],
  ['DELETE', /^\/api\/clinic\/files\/([^/]+)$/, 'clinical', ({ m }) => files.fileDelete(m[1])],

  // ---------------- clinic: pick-lists (conditions, referral sources, procedures ...) ----------------
  ['GET', /^\/api\/clinic\/lists$/, 'clinic_staff', async () => lists.listCatalog()],
  ['GET', /^\/api\/clinic\/lists\/([a-z-]+)$/, 'clinic_staff', ({ user, m, query }) => lists.listItems(m[1], { query, user })],
  ['POST', /^\/api\/clinic\/lists\/([a-z-]+)$/, 'clinic_staff', ({ user, m, body }) => lists.listCreate(user, m[1], body)],
  ['PUT', /^\/api\/clinic\/lists\/([a-z-]+)\/([^/]+)$/, 'clinic_staff', ({ user, m, body }) => lists.listUpdate(user, m[1], m[2], body)],
  ['DELETE', /^\/api\/clinic\/lists\/([a-z-]+)\/([^/]+)$/, 'clinic_staff', ({ user, m }) => lists.listRemove(user, m[1], m[2])],

  // ---------------- clinic: admins only ----------------
  ['GET', /^\/api\/clinic\/attendance$/, 'clinic_admin', ({ user, query }) => clinic.attendanceList(user, { query })],
  ['PUT', /^\/api\/clinic\/leaves\/([^/]+)\/review$/, 'clinic_admin', ({ user, m, body }) => clinic.leaveReview(user, m[1], body)],
  ['GET', /^\/api\/clinic\/staff$/, 'clinic_admin', ({ user }) => clinic.staffList(user)],
  ['POST', /^\/api\/clinic\/staff$/, 'clinic_admin', ({ user, body }) => clinic.staffCreate(user, body)],
  ['PUT', /^\/api\/clinic\/staff\/([^/]+)\/active$/, 'clinic_admin', ({ user, m, body }) => clinic.staffSetActive(user, m[1], body?.active === true)],
  ['POST', /^\/api\/clinic\/staff\/([^/]+)\/reset-password$/, 'clinic_admin', ({ user, m }) => clinic.staffResetPassword(user, m[1])],
]

/** Returns { status, json }. `getUser(req)` is injected so tests can fake the login. */
export async function dispatch({ method, path, query = {}, body, req, getUser }) {
  try {
    const clean = path.length > 1 ? path.replace(/\/+$/, '') : path
    for (const [verb, pattern, access, handler] of routes) {
      if (verb !== method) continue
      const m = clean.match(pattern)
      if (!m) continue

      let user = null
      if (access !== 'public') {
        user = await getUser(req)
        if (!user) throw new ApiError(401, 'Authentication required')
        if (user.role === 'DISABLED' && clean !== '/api/auth/me') {
          throw new ApiError(403, 'This account is not active. Please contact your clinic admin.')
        }
        if (!allowed(user, access)) throw new ApiError(403, 'Access denied')
      }
      if (clean !== '/api/health') await ensureSchema()
      const result = await handler({ m, query, body: body ?? {}, user })
      if (result && result.__status) return { status: result.__status, json: result.data }
      return { status: 200, json: result }
    }
    throw new ApiError(404, 'Not found')
  } catch (e) {
    if (e instanceof ApiError) return { status: e.status, json: { error: e.message } }
    if (e?.code === '42P01') {
      console.error('Missing table:', e.message)
      return { status: 503, json: { error: 'The clinic database is not set up yet. Run "npm run db:clinic" once.' } }
    }
    console.error('Unhandled error on', method, path, e)
    return { status: 500, json: { error: 'Something went wrong. Please try again.' } }
  }
}

/** Razorpay -> us. Trusted only if the HMAC signature of the raw body is valid. */
export async function handleWebhook(rawBody, signature) {
  try {
    if (!verifyWebhookSignature(rawBody, signature)) throw new ApiError(400, 'Invalid signature')
    let root
    try {
      root = JSON.parse(rawBody)
    } catch {
      throw new ApiError(400, 'Invalid payload')
    }
    if (root.event === 'payment.captured' || root.event === 'order.paid') {
      const payment = root.payload?.payment?.entity || {}
      if (payment.order_id && payment.id) {
        await ensureSchema()
        await orders.handleProviderPaid(payment.order_id, payment.id)
      }
    }
    return { status: 200, json: { status: 'ok' } }
  } catch (e) {
    if (e instanceof ApiError) return { status: e.status, json: { error: e.message } }
    console.error('Webhook error', e)
    return { status: 500, json: { error: 'Something went wrong.' } }
  }
}
