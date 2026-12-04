// Demo mode: log in as a demo person without Clerk. Local use only (see server/demo.js).
export const DEMO = import.meta.env.VITE_DEMO_MODE === 'true'

const KEY = 'md_demo_user'
export const getDemoUserId = () => {
  try {
    return localStorage.getItem(KEY) || ''
  } catch {
    return ''
  }
}
export const setDemoUserId = (id) => {
  try {
    if (id) localStorage.setItem(KEY, id)
    else localStorage.removeItem(KEY)
  } catch { /* storage unavailable */ }
}
