import { useEffect, useState } from 'react'
import { Capacitor } from '@capacitor/core'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { Spinner } from '../components/ui'

/**
 * Google login happens in Chrome (Google does not allow it inside an app). Chrome lands here, signed in.
 * We ask the server for a one-time ticket and open the Metro Dental app with it.
 */
export default function AppHandoff() {
  const { user, loading } = useAuth()
  const [link, setLink] = useState('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (loading || !user || Capacitor.isNativePlatform()) return
    let cancelled = false
    api
      .post('/api/auth/app-ticket')
      .then((res) => {
        if (cancelled) return
        const url = `com.metrodental.app://oauth-callback?ticket=${encodeURIComponent(res.data.ticket)}`
        setLink(url)
        window.location.href = url
      })
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [loading, user])

  if (loading) return <Spinner label="Finishing sign-in..." />

  if (Capacitor.isNativePlatform() || !user || failed) {
    return (
      <div className="container-x py-16 text-center">
        <p className="font-semibold">{failed ? 'Could not open the app.' : 'Sign in to continue.'}</p>
        <Link to="/login" className="btn-outline mt-6 inline-block">Go to login</Link>
      </div>
    )
  }

  return (
    <div className="container-x py-16 text-center">
      <p className="font-semibold">You are signed in.</p>
      <p className="mt-1 text-sm text-ink-500">Opening the Metro Dental app...</p>
      {link && (
        <a href={link} className="btn-primary mt-6 inline-block">Open Metro Dental app</a>
      )}
    </div>
  )
}
