import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useNavigate } from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'
import { Toaster } from 'react-hot-toast'
import App from './App'
import { AuthProvider, DemoAuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { clerkAppearance } from './lib/clerkAppearance'
import { DEMO } from './lib/demo'
import './index.css'

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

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
