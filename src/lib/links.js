// Address of the full clinic system (a second website that shares this app's login and database).
export const FULL_CLINIC_URL = (import.meta.env.VITE_CLINIC_WEB_URL || '').replace(/\/+$/, '')
