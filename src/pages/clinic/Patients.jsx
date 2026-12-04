import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { useApi, useDebounced } from '../../lib/useApi'
import { Spinner } from '../../components/ui'
import { useClinic } from './ClinicContext'
import { Empty, PageHeader, Retry, dateIST } from './kit'

export default function Patients() {
  const { clinicId, clinicName } = useClinic()
  const [search, setSearch] = useState('')
  const q = useDebounced(search.trim(), 300)
  const { data, loading, error, reload } = useApi('/api/clinic/patients', { search: q, clinicId })

  return (
    <>
      <PageHeader title="Patients" action={<Link to="/clinic/patients/new" className="btn-primary btn-sm"><Plus size={14} /> New</Link>} />
      <div className="relative mb-4">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-300" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone or patient ID" className="input !pl-10" inputMode="search" />
      </div>

      {loading && !data ? <Spinner label="Searching..." /> : error ? <Retry message={error} onRetry={reload} /> : data.patients.length === 0 ? (
        <Empty text={q ? 'No patient found. Check the spelling or add a new patient.' : 'No patients yet.'} />
      ) : (
        <>
          <ul className="space-y-2">
            {data.patients.map((p) => (
              <li key={p.patient_id}>
                <Link to={`/clinic/patients/${p.patient_id}`} className="card flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{p.name}</p>
                    <p className="truncate text-xs text-ink-500">
                      {p.patient_id} · {p.primary_phone}{p.age ? ` · ${p.age}y` : ''}
                    </p>
                  </div>
                  <div className="shrink-0 text-right text-[11px] text-ink-500">
                    <p>{clinicName(p.registered_clinic_id)}</p>
                    {p.last_visit_date && <p>Last visit {dateIST(p.last_visit_date)}</p>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          {data.total > data.patients.length && (
            <p className="mt-3 text-center text-xs text-ink-500">Showing {data.patients.length} of {data.total}. Use search to narrow down.</p>
          )}
        </>
      )}
    </>
  )
}
