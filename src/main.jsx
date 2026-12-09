import { StrictMode } from 'react'
import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useNavigate } from 'react-router-dom'
import { App as CapacitorApp } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'
import { ClerkProvider } from '@clerk/react'
import { Toaster } from 'react-hot-toast'
import App from './App'
import { AuthProvider, DemoAuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { clerkAppearance } from './lib/clerkAppearance'
import { DEMO } from './lib/demo'
import './index.css'

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

function AppUrlListener() {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return

    let active = true
    let removeListener
    const handleUrl = (value) => {
      try {
        const url = new URL(value)
        if (url.protocol !== 'com.metrodental.app:' || url.hostname !== 'oauth-callback') return
        // Full reload (not navigate) so Clerk reads the sign-in token that Chrome handed back in the link
        window.location.replace(`/${url.search}${url.hash}`)
      } catch (error) {
        console.error('Unable to handle the app sign-in callback URL.', error)
      }
    }

    CapacitorApp.addListener('appUrlOpen', ({ url }) => handleUrl(url))
      .then((listener) => {
        if (active) removeListener = () => listener.remove()
        else listener.remove()
      })
      .catch((error) => console.error('Unable to listen for app sign-in callback URLs.', error))

    CapacitorApp.getLaunchUrl()
      .then((launch) => {
        if (active && launch?.url) handleUrl(launch.url)
      })
      .catch((error) => console.error('Unable to read the app launch URL.', error))

    return () => {
      active = false
      removeListener?.()
    }
  }, [])

  return null
}

// Lets Clerk move between pages without a full reload
function WithClerk({ children }) {
  const navigate = useNavigate()
  return (
    <ClerkProvider
      publishableKey={publishableKey}
      routerPush={(to) => navigate(to)}
      routerReplace={(to) => navigate(to, { replace: true })}
      afterSignOutUrl="/"
      appearance={clerkAppearance}
    >
      {children}
    </ClerkProvider>
  )
}

const content = (
  <CartProvider>
    <AppUrlListener />
    <App />
    <Toaster position="top-center" toastOptions={{ duration: 3500, style: { fontSize: '14px', borderRadius: '0px' } }} />
  </CartProvider>
)

const root = document.getElementById('root')
if (DEMO) {
  // Demo mode: no Clerk at all
  createRoot(root).render(
    <StrictMode>
      <BrowserRouter>
        <DemoAuthProvider>{content}</DemoAuthProvider>
      </BrowserRouter>
    </StrictMode>,
  )
} else if (!publishableKey) {
  root.innerHTML =
    '<p style="font-family:sans-serif;padding:2rem">Missing VITE_CLERK_PUBLISHABLE_KEY. Add it to your .env file and restart <code>npm run dev</code>.</p>'
} else {
  createRoot(root).render(
    <StrictMode>
      <BrowserRouter>
        <WithClerk>
          <AuthProvider>{content}</AuthProvider>
        </WithClerk>
      </BrowserRouter>
    </StrictMode>,
  )
}