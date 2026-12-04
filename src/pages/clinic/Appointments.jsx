import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import api, { errorMessage } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { Spinner } from '../../components/ui'
import { useClinic } from './ClinicContext'
import { APPT_LABELS, APPT_TONE, Badge, Empty, PageHeader, Retry, addDays, prettyDay, timeIST, todayIST } from './kit'

// the next step of a visit, one tap
const NEXT = {
  SCHEDULED: ['WAITING', 'Check in'],
  CONFIRMED: ['WAITING', 'Check in'],
  WAITING: ['ENGAGED', 'With doctor'],
  ENGAGED: ['IN_PROGRESS', 'Start'],
  IN_PROGRESS: ['COMPLETED', 'Complete'],
}
const CAN_CLOSE = ['SCHEDULED', 'CONFIRMED', 'WAITING']

export default function Appointments() {
  const { clinicId, clinicName } = useClinic()
  const [date, setDate] = useState(todayIST())
  const [busy, setBusy] = useState('')
  const { data, loading, error, reload } = useApi('/api/clinic/appointments', { date, clinicId }, { enabled: Boolean(clinicId) })

  const setStatus = async (id, status) => {
    setBusy(id)
    try {
      await api.put(`/api/clinic/appointments/${id}/status`, { status })
      reload()
    } catch (e) {
      toast.error(errorMessage(e))
    } finally {
      setBusy('')
    }
  }

  return (
    <>
      <PageHeader title="Visits" action={<Link to="/clinic/appointments/new" className="btn-primary btn-sm"><Plus size={14} /> New</Link>} />
      <div className="card mb-4 flex items-center justify-between p-2">
        <button onClick={() => setDate(addDays(date, -1))} className="flex h-11 w-11 items-center justify-center" aria-label="Previous day"><ChevronLeft size={20} /></button>
        <div className="text-center">
          <p className="text-sm font-semibold">{date === todayIST() ? 'Today' : prettyDay(date)}</p>
          <p className="text-[11px] text-ink-500">{clinicName()}</p>
        </div>
        <button onClick={() => setDate(addDays(date, 1))} className="flex h-11 w-11 items-center justify-center" aria-label="Next day"><ChevronRight size={20} /></button>
      </div>

      {loading && !data ? <Spinner label="Loading visits..." /> : error && !data ? <Retry message={error} onRetry={reload} /> : data.appointments.length === 0 ? (
        <Empty text="No visits on this day." />
      ) : (
        <ul className="space-y-3">
          {data.appointments.map((a) => {
            const next = NEXT[a.status]
            return (
              <li key={a.appointment_id} className="card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{timeIST(a.appointment_date)}{a.token_number ? ` · ${a.token_number}` : ''}{a.is_walk_in ? ' · walk-in' : ''}</p>
                    <Link to={`/clinic/patients/${a.patient_id}`} className="block truncate text-base font-semibold text-primary">{a.patient_name}</Link>
                    <p className="truncate text-xs text-ink-500">{a.doctor_name}{a.planned_procedures ? ` · ${a.planned_procedures}` : ''}</p>
                  </div>
                  <Badge tone={APPT_TONE[a.status]}>{APPT_LABELS[a.status]}</Badge>
                </div>
                {(next || CAN_CLOSE.includes(a.status)) && (
                  <div className="mt-3 flex items-center gap-2">
                    {next && (
                      <button disabled={busy === a.appointment_id} onClick={() => setStatus(a.appointment_id, next[0])} className="btn-primary btn-sm flex-1">
                        {busy === a.appointment_id ? '...' : next[1]}
                      </button>
                    )}
                    {CAN_CLOSE.includes(a.status) && (
                      <>
                        <button disabled={busy === a.appointment_id} onClick={() => setStatus(a.appointment_id, 'NO_SHOW')} className="btn-outline btn-sm">No show</button>
                        <button disabled={busy === a.appointment_id} onClick={() => setStatus(a.appointment_id, 'CANCELLED')} className="btn-outline btn-sm">Cancel</button>
                      </>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
