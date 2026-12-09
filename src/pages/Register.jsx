import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { Capacitor } from '@capacitor/core'
import { SignUp } from '@clerk/react'
import { useAuth } from '../context/AuthContext'
import { Spinner } from '../components/ui'
import AuthShell from '../components/AuthShell'
import { clerkAppearance } from '../lib/clerkAppearance'
import { clearFrom, peekFrom } from './Login'
import { DEMO } from '../lib/demo'

export default function Register() {
  const { user, loading, homePath } = useAuth()
  useEffect(() => {
    if (user) clearFrom()
  }, [user])

  if (DEMO) return <Navigate to="/login" replace />
  if (loading) return <Spinner label="Checking your session..." />
  if (user) return <Navigate to={user.role === 'CUSTOMER' ? peekFrom() || '/' : homePath} replace />

  return (
    <AuthShell
      eyebrow="Join the Clinic"
      title="Your smile, our care."
      text="Create an account to order dental products, track deliveries and keep everything connected to your care."
      bullets={['Gentle, precise dental care', 'Simple online ordering', 'One account for every clinic']}
    >
      <SignUp
        routing="path"
        path="/register"
        signInUrl="/login"
        fallbackRedirectUrl="/login"
        forceRedirectUrl={Capacitor.isNativePlatform() ? `${window.location.origin}/app-handoff` : undefined}
        appearance={clerkAppearance}
      />
    </AuthShell>
  )
}
