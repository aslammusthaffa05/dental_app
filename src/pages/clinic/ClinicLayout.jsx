import { NavLink, Outlet, Link } from 'react-router-dom'
import { CalendarDays, ClipboardList, Clock, LayoutDashboard, LogOut, UserCog, Users } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { ClinicProvider, useClinic } from './ClinicContext'
import { ROLE_LABELS } from './kit'

function Shell() {
  const { user, role, logout, isClinicAdmin, isSuperAdmin } = useAuth()
  const { clinics, clinicId, setClinicId } = useClinic()

  const tabs = [
    { to: '/clinic', label: 'Home', icon: LayoutDashboard, end: true },
    { to: '/clinic/patients', label: 'Patients', icon: Users },
    { to: '/clinic/appointments', label: 'Visits', icon: CalendarDays },
    { to: '/clinic/attendance', label: 'Attendance', icon: Clock },
    { to: '/clinic/leaves', label: 'Leave', icon: ClipboardList },
    ...(isClinicAdmin ? [{ to: '/clinic/staff', label: 'Staff', icon: UserCog }] : []),
  ]

  return (
    <div className="flex min-h-screen flex-col bg-muted">
      <header className="sticky top-0 z-30 border-b border-border bg-white pt-[env(safe-area-inset-top)] print:hidden">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-2 px-4 py-2.5">
          <div className="min-w-0">
            <p className="truncate font-serif text-lg font-semibold leading-tight text-primary">Metro Dental</p>
            <p className="truncate text-[11px] uppercase tracking-wider text-ink-500">{ROLE_LABELS[role] || role}</p>
          </div>
          <div className="flex items-center gap-1.5">
            {clinics.length > 1 && (
              <select value={clinicId} onChange={(e) => setClinicId(e.target.value)} className="input !w-auto !py-1.5 !text-xs" aria-label="Clinic">
                {clinics.map((c) => <option key={c.clinicId} value={c.clinicId}>{c.name}</option>)}
              </select>
            )}
            {isSuperAdmin && <Link to="/admin" className="btn-outline btn-sm">Shop</Link>}
            <Link to="/clinic/account" className="btn-ghost btn-sm" aria-label="My account">{(user?.name || '?').slice(0, 1).toUpperCase()}</Link>
            <button onClick={logout} className="btn-ghost btn-sm" aria-label="Log out"><LogOut size={16} /></button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-28 pt-4">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] print:hidden" aria-label="Clinic sections">
        <div className="mx-auto flex max-w-3xl">
          {tabs.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${isActive ? 'text-primary' : 'text-ink-500'}`
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}

export default function ClinicLayout() {
  return (
    <ClinicProvider>
      <Shell />
    </ClinicProvider>
  )
}
