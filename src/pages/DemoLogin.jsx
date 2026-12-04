import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api, { errorMessage } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { Spinner } from '../components/ui'
import AuthShell from '../components/AuthShell'
import { clearFrom, peekFrom } from './Login'

const LABEL = {
  CUSTOMER: 'Customer',
  SHOP_ADMIN: 'Shop admin',
  SUPER_ADMIN: 'Owner',
  CLINIC_ADMIN: 'Clinic admin',
  GENERAL_DOCTOR: 'Doctor',
  ASSISTANT_DOCTOR: 'Assistant doctor',
  RECEPTIONIST: 'Receptionist',
}

/** Demo mode login: tap a person, no password. Shown instead of Clerk. */
export default function DemoLogin() {
  const { user, loading, homePath, demoLogin } = useAuth()
  const [people, setPeople] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/demo/users').then((res) => setPeople(res.data.users)).catch((e) => setError(errorMessage(e)))
  }, [])
  useEffect(() => {
    if (user) clearFrom()
  }, [user])

  if (loading) return <Spinner label="Checking your session..." />
  if (user) return <Navigate to={user.role === 'CUSTOMER' ? peekFrom() || '/' : homePath} replace />

  return (
    <AuthShell
      eyebrow="Demo mode"
      title="Choose who to log in as."
      text="This is a demo copy of the app. Pick a role to see exactly what that person sees. No password is needed."
      bullets={['Customer: shop and orders', 'Admins: shop or clinic management', 'Staff: patients, visits, attendance']}
    >
      <div className="card p-5">
        <p className="mb-4 rounded bg-amber-50 p-3 text-xs text-amber-900">Demo only. Never turn this on for a live website.</p>
        {error && <p className="mb-3 text-sm text-red-700">{error}</p>}
        {!people && !error && <Spinner label="Loading demo people..." />}
        <ul className="space-y-2">
          {(people || []).map((p) => (
            <li key={p.id}>
              <button
                className="flex w-full items-center justify-between gap-3 rounded border border-border bg-white p-3.5 text-left hover:border-primary"
                onClick={() => demoLogin(p.id).catch(() => toast.error('Could not log in'))}
              >
                <span className="font-semibold">{p.name}</span>
                <span className="text-xs uppercase tracking-wider text-ink-500">{LABEL[p.role] || p.role}</span>
              </button>
            </li>
          ))}
        </ul>
        {people && people.length <= 2 && (
          <p className="mt-4 text-xs text-ink-500">Only customer and shop admin are listed. Run <code>npm run demo:seed</code> to add the clinic team and sample data.</p>
        )}
      </div>
    </AuthShell>
  )
}
