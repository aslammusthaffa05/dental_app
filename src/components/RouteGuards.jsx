import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Spinner } from './ui'
import { FULL_CLINIC_URL } from '../lib/links'

/** Any logged-in user. Others are sent to the login page and brought back afterwards. */
export function RequireAuth() {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <Spinner label="Checking your session..." />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}

/** Shop pages, cart, checkout and "my orders" are for customers only: staff and admins go to their own area. */
export function BlockAdmin() {
  const { loading, user, role, homePath } = useAuth()
  if (!loading && user && role !== 'CUSTOMER') return <Navigate to={homePath} replace />
  return <Outlet />
}

/**
 * Shop admin area (products + paid orders). The real protection is on the server (every /api/admin call
 * checks the role); this just keeps other people from seeing an empty screen.
 */
export function RequireAdmin() {
  const { user, loading, isShopAdmin, homePath } = useAuth()
  const location = useLocation()
  if (loading) return <Spinner label="Checking your session..." />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (!isShopAdmin) return <Navigate to={homePath} replace />
  return <Outlet />
}

function Notice({ title, text, showFull = false }) {
  const { logout } = useAuth()
  return (
    <div className="container-x py-20 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-ink-500">{text}</p>
      {showFull && FULL_CLINIC_URL && (
        <a href={FULL_CLINIC_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Open the full clinic system</a>
      )}
      <div><button onClick={logout} className="btn-outline mt-4">Log out</button></div>
    </div>
  )
}

/** Clinic screens: doctors, receptionists, clinic admins and the super admin. */
export function RequireClinic() {
  const { user, loading, isClinicStaff, role } = useAuth()
  const location = useLocation()
  if (loading) return <Spinner label="Checking your session..." />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (isClinicStaff) return <Outlet />
  if (role === 'DISABLED') {
    return <Notice title="Account not active" text="This account has been switched off or is not set up yet. Please contact your clinic admin." />
  }
  if (role === 'LAB_TECHNICIAN' || role === 'VENDOR') {
    return <Notice title="Not available in the app yet" text="Lab and vendor screens are in the full clinic system. Use the button below." showFull />
  }
  return <Navigate to="/" replace />
}

export function RequireClinicAdmin() {
  const { isClinicAdmin } = useAuth()
  if (!isClinicAdmin) return <Navigate to="/clinic" replace />
  return <Outlet />
}
