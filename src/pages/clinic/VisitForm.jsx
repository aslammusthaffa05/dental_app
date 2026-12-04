import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Plus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import api, { errorMessage } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { useAuth } from '../../context/AuthContext'
import { Spinner } from '../../components/ui'
import { useClinic } from './ClinicContext'
import { VISIT_TYPE } from './VisitsTab'
import { Field, PageHeader, Retry, todayIST } from './kit'

const istDay = (iso) => (iso ? new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date(iso)) : '')
const VITALS = [['age', 'Age'], ['weight', 'Weight (kg)'], ['bloodPressure', 'BP (e.g. 120/80)'], ['bloodSugar', 'Sugar'], ['pulseRate', 'Pulse'], ['spo2', 'SpO2 %']]

const blank = () => ({
  visitDate: todayIST(), visitType: 'NEW_PROBLEM', chiefComplaint: '', diagnosis: '', treatmentGiven: '', injectionGiven: false,
  vitalSigns: { age: '', weight: '', bloodPressure: '', bloodSugar: '', pulseRate: '', spo2: '' },
  dentalChartEntries: [], additionalNotes: '', nextVisitDate: '', status: 'DRAFT',
})

/** One screen for: record a new visit, edit a visit, or just read it (receptionists). */
export default function VisitForm() {
  const { patientId: patientParam, visitId } = useParams()
  const isNew = !visitId
  const navigate = useNavigate()
  const { canClinical } = useAuth()
  const { clinicId } = useClinic()
  const { data, loading, error, reload } = useApi(`/api/clinic/visits/${encodeURIComponent(visitId || '')}`, {}, { enabled: !isNew })
  const [f, setF] = useState(blank())
  const [origDay, setOrigDay] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!data) return
    const v = data.visit
    const vs = v.vital_signs || {}
    setOrigDay(istDay(v.visit_date))
    setF({
      visitDate: istDay(v.visit_date), visitType: v.visit_type, chiefComplaint: v.chief_complaint || '', diagnosis: v.diagnosis || '',
      treatmentGiven: v.treatment_given || '', injectionGiven: v.injection_given === true,
      vitalSigns: { age: vs.age ?? '', weight: vs.weight ?? '', bloodPressure: vs.bloodPressure ?? '', bloodSugar: vs.bloodSugar ?? '', pulseRate: vs.pulseRate ?? '', spo2: vs.spo2 ?? '' },
      dentalChartEntries: (v.dental_chart_entries || []).map((r) => ({ ...r, notes: r.notes || '' })),
      additionalNotes: v.additional_notes || '', nextVisitDate: istDay(v.next_visit_date), status: v.status,
    })
  }, [data])

  if (!isNew && loading && !data) return <Spinner label="Loading visit..." />
  if (!isNew && error && !data) return <Retry message={error} onRetry={reload} />

  const patientId = isNew ? patientParam : data?.visit.patient_id
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))
  const setVital = (k) => (e) => setF((s) => ({ ...s, vitalSigns: { ...s.vitalSigns, [k]: e.target.value } }))
  const setRow = (i, k, v) => setF((s) => ({ ...s, dentalChartEntries: s.dentalChartEntries.map((r, j) => (j === i ? { ...r, [k]: v } : r)) }))

  const save = async (status) => {
    setBusy(true)
    try {
      // keep the original time of day unless the date was changed
      const visitDate = isNew ? (f.visitDate === todayIST() ? new Date().toISOString() : `${f.visitDate}T12:00:00+05:30`) : f.visitDate === origDay ? undefined : `${f.visitDate}T12:00:00+05:30`
      const payload = { ...f, status, visitDate, nextVisitDate: f.nextVisitDate ? `${f.nextVisitDate}T09:00:00+05:30` : null }
      if (isNew) await api.post('/api/clinic/visits', { ...payload, patientId, clinicId })
      else await api.put(`/api/clinic/visits/${encodeURIComponent(visitId)}`, payload)
      toast.success(status === 'COMPLETED' ? 'Visit completed' : 'Draft saved')
      navigate(`/clinic/patients/${patientId}?tab=visits`, { replace: true })
    } catch (e) {
      toast.error(errorMessage(e))
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader title={isNew ? 'Record a visit' : `Visit ${visitId}`} back={patientId ? `/clinic/patients/${patientId}?tab=visits` : '/clinic/patients'} />
      {!canClinical && <p className="mb-3 rounded bg-secondary p-3 text-xs text-ink-500">You can read visit records. Only doctors can change them.</p>}
      <fieldset disabled={!canClinical || busy} className="card space-y-4 p-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Date"><input type="date" className="input" value={f.visitDate} onChange={set('visitDate')} required /></Field>
          <Field label="Type">
            <select className="input" value={f.visitType} onChange={set('visitType')}>
              {Object.entries(VISIT_TYPE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Chief complaint"><textarea className="input" rows={2} maxLength={1000} value={f.chiefComplaint} onChange={set('chiefComplaint')} /></Field>
        <Field label="Diagnosis"><textarea className="input" rows={2} maxLength={1000} value={f.diagnosis} onChange={set('diagnosis')} /></Field>
        <Field label="Treatment given"><textarea className="input" rows={3} maxLength={2000} value={f.treatmentGiven} onChange={set('treatmentGiven')} /></Field>
        <label className="flex items-center gap-3 text-sm"><input type="checkbox" className="h-5 w-5" checked={f.injectionGiven} onChange={(e) => setF((s) => ({ ...s, injectionGiven: e.target.checked }))} /> Injection given</label>

        <div>
          <span className="label">Vital signs</span>
          <div className="grid grid-cols-2 gap-3">
            {VITALS.map(([k, label]) => (
              <input key={k} className="input" placeholder={label} aria-label={label} value={f.vitalSigns[k]} onChange={setVital(k)} inputMode={k === 'bloodPressure' ? 'text' : 'decimal'} maxLength={20} />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="label !mb-0">Dental chart</span>
            <button type="button" className="btn-outline btn-sm" onClick={() => setF((s) => ({ ...s, dentalChartEntries: [...s.dentalChartEntries, { region: 'UPPER_JAW', toothNumber: '', procedureDone: '', notes: '' }] }))}><Plus size={14} /> Tooth</button>
          </div>
          {f.dentalChartEntries.length === 0 && <p className="text-xs text-ink-500">No teeth added.</p>}
          <ul className="space-y-2">
            {f.dentalChartEntries.map((r, i) => (
              <li key={i} className="grid grid-cols-[1fr_5rem_auto] gap-2 border border-border p-2.5">
                <select className="input" value={r.region} onChange={(e) => setRow(i, 'region', e.target.value)}>
                  <option value="UPPER_JAW">Upper jaw</option><option value="LOWER_JAW">Lower jaw</option>
                </select>
                <input className="input" placeholder="Tooth" value={r.toothNumber} onChange={(e) => setRow(i, 'toothNumber', e.target.value)} maxLength={12} />
                <button type="button" className="btn-ghost btn-sm" aria-label="Remove tooth" onClick={() => setF((s) => ({ ...s, dentalChartEntries: s.dentalChartEntries.filter((_, j) => j !== i) }))}><Trash2 size={16} /></button>
                <input className="input col-span-3" placeholder="Procedure done" value={r.procedureDone} onChange={(e) => setRow(i, 'procedureDone', e.target.value)} maxLength={200} />
              </li>
            ))}
          </ul>
        </div>

        <Field label="Additional notes"><textarea className="input" rows={2} maxLength={3000} value={f.additionalNotes} onChange={set('additionalNotes')} /></Field>
        <Field label="Next visit"><input type="date" className="input" value={f.nextVisitDate} onChange={set('nextVisitDate')} min={todayIST()} /></Field>
      </fieldset>

      {canClinical && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button className="btn-outline" disabled={busy} onClick={() => save('DRAFT')}>Save draft</button>
          <button className="btn-primary" disabled={busy} onClick={() => save('COMPLETED')}>{busy ? 'Saving...' : 'Complete visit'}</button>
        </div>
      )}
    </>
  )
}
