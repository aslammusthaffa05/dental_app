import { Link } from 'react-router-dom'
import { useApi } from '../../lib/useApi'
import { useAuth } from '../../context/AuthContext'
import { Spinner } from '../../components/ui'
import { Empty, Retry, dateIST } from './kit'

export default function RxTab({ patientId }) {
  const { canClinical } = useAuth()
  const { data, loading, error, reload } = useApi(`/api/clinic/patients/${encodeURIComponent(patientId)}/prescriptions`)
  if (loading && !data) return <Spinner label="Loading prescriptions..." />
  if (error && !data) return <Retry message={error} onRetry={reload} />
  return (
    <>
      {canClinical && <Link to={`/clinic/patients/${patientId}/prescriptions/new`} className="btn-primary mb-3 w-full">New prescription</Link>}
      {data.prescriptions.length === 0 ? <Empty text="No prescriptions yet." /> : (
        <ul className="space-y-2">
          {data.prescriptions.map((r) => (
            <li key={r.prescription_id}>
              <Link to={`/clinic/patients/${patientId}/prescriptions/${r.prescription_id}`} className="card block p-4">
                <p className="text-sm font-semibold">{r.prescription_id} · {dateIST(r.date)}</p>
                <p className="truncate text-xs text-ink-500">{r.doctor_name || 'Doctor not set'}</p>
                <p className="mt-1 truncate text-sm">{(r.medicines || []).map((m) => m.drugName).join(', ')}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
