import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { SignIn, useClerk } from '@clerk/react'
import { useAuth } from '../context/AuthContext'
import { Spinner } from '../components/ui'
import AuthShell from '../components/AuthShell'
import { clerkAppearance } from '../lib/clerkAppearance'
import { DEMO } from '../lib/demo'
import DemoLogin from './DemoLogin'

const FROM_KEY = 'dc_from'
const rememberFrom = (path) => {
  try {
    if (path) sessionStorage.setItem(FROM_KEY, path)
  } catch { /* storage unavailable */ }
}
export const peekFrom = () => {
  try {
    return sessionStorage.getItem(FROM_KEY)
  } catch {
    return null
  }
}
export const clearFrom = () => {
  try {
    sessionStorage.removeItem(FROM_KEY)
  } catch { /* storage unavailable */ }
}

function ClerkLogin() {
  const { user, loading, isSignedIn, homePath } = useAuth()
  const clerk = useClerk()
  const from = useLocation().state?.from

  // Remember where the customer was going (e.g. /checkout) so we can send them back after login
  useEffect(() => rememberFrom(from), [from])
  useEffect(() => {
    if (user) clearFrom()
  }, [user])

  if (loading) return <Spinner label="Checking your session..." />
  if (user) return <Navigate to={user.role === 'CUSTOMER' ? peekFrom() || '/' : homePath} replace />

  // Signed in with Clerk but our server could not load the account
  if (isSignedIn) {
    return (
      <div className="container-x py-16 text-center">
        <p className="font-semibold">We could not load your account.</p>
        <p className="mt-1 text-sm text-ink-500">Please check your connection and try again.</p>
        <button onClick={() => clerk.signOut()} className="btn-outline mt-6">Sign out</button>
      </div>
    )
  }

  return (
    <AuthShell
      eyebrow="Patient Portal"
      title="Welcome back."
      text="Sign in to keep your orders and appointments in one calm, convenient place."
      bullets={['Track your orders', 'Fast, secure checkout', 'Clinic staff: use the login your clinic admin gave you']}
    >
      <SignIn
        routing="path"
        path="/login"
        signUpUrl="/register"
        fallbackRedirectUrl="/login"
        forceRedirectUrl={Capacitor.isNativePlatform() ? `${window.location.origin}/app-handoff` : undefined}
        appearance={clerkAppearance}
      />
    </AuthShell>
  )
}

export default function Login() {
  return DEMO ? <DemoLogin /> : <ClerkLogin />
}
