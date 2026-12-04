import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Plus } from 'lucide-react'
import api, { errorMessage } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { useClinic } from './ClinicContext'
import PatientCatalogChips from './PatientCatalogChips'
import { Field, PageHeader, Retry } from './kit'

const BLOOD = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']

export default function PatientNew() {
  const { clinicId, clinicName } = useClinic()
  const navigate = useNavigate()
  const referrals = useApi('/api/clinic/lists/referral-sources')
  const conditions = useApi('/api/clinic/lists/medical-conditions')
  const groups = useApi('/api/clinic/lists/patient-groups', { clinicId })
  const [newReferralSources, setNewReferralSources] = useState([])
  const [referralDraft, setReferralDraft] = useState('')
  const [addingReferral, setAddingReferral] = useState(false)
  const [f, setF] = useState({
    practoPatientId: '', name: '', gender: '', dateOfBirth: '', age: '', bloodGroup: '', anniversary: '',
    referredById: '', primaryPhone: '', secondaryPhone: '', email: '', languagePreference: 'English',
    street: '', locality: '', city: '', pincode: '', allergies: '', pastDiseases: [], medicalHistory: [],
    otherHistory: '', groups: [],
  })
  const [busy, setBusy] = useState(false)
  const set = (key) => (event) => setF((state) => ({ ...state, [key]: event.target.value }))
  const setList = (key) => (value) => setF((state) => ({ ...state, [key]: value }))
  const referralSources = [...(referrals.data?.items || []), ...newReferralSources]
  const selectedReferral = referralSources.find((item) => item.id === f.referredById)

  const addReferralSource = async () => {
    const name = referralDraft.trim()
    if (!name || addingReferral) return
    const existing = referralSources.find((item) => item.name.toLowerCase() === name.toLowerCase())
    if (existing) {
      setF((state) => ({ ...state, referredById: existing.id }))
      setReferralDraft('')
      return
    }
    setAddingReferral(true)
    try {
      const { data } = await api.post('/api/clinic/lists/referral-sources', { name, clinicId })
      setNewReferralSources((current) => [...current, data])
      setF((state) => ({ ...state, referredById: data.id }))
      setReferralDraft('')
      toast.success('Referral source added')
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setAddingReferral(false)
    }
  }

  const submit = async (event) => {
    event.preventDefault()
    setBusy(true)
    try {
      const { data } = await api.post('/api/clinic/patients', {
        ...f,
        referredByName: selectedReferral?.name || '',
        registeredClinicId: clinicId,
        address: { street: f.street, locality: f.locality, city: f.city, pincode: f.pincode },
      })
      toast.success(`Patient ${data.patientId} added`)
      navigate(`/clinic/patients/${data.patientId}`, { replace: true })
    } catch (error) {
      toast.error(errorMessage(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader title="New patient" back="/clinic/patients" />
      <form onSubmit={submit} className="space-y-4">
        <section className="card space-y-4 p-4">
          <div>
            <h2 className="font-semibold">Patient details</h2>
            <p className="mt-1 text-xs text-ink-500">Registering at {clinicName()}. A patient ID will be assigned when saved.</p>
          </div>
          <Field label="Practo patient ID"><input className="input" value={f.practoPatientId} onChange={set('practoPatientId')} maxLength={100} placeholder="Optional migration reference" /></Field>
          <Field label="Patient name *"><input className="input" value={f.name} onChange={set('name')} required maxLength={100} autoComplete="off" /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Gender *">
              <select className="input" value={f.gender} onChange={set('gender')} required>
                <option value="">Choose</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </Field>
            <Field label="Blood group">
              <select className="input" value={f.bloodGroup} onChange={set('bloodGroup')}>
                <option value="">Unknown</option>
                {BLOOD.map((blood) => <option key={blood}>{blood}</option>)}
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date of birth">
              <input type="date" className="input" value={f.dateOfBirth} onChange={(event) => setF((state) => ({ ...state, dateOfBirth: event.target.value, age: event.target.value ? '' : state.age }))} />
            </Field>
            <Field label="Age (if DOB unknown)">
              <input type="number" className="input" value={f.age} onChange={(event) => setF((state) => ({ ...state, age: event.target.value, dateOfBirth: event.target.value ? '' : state.dateOfBirth }))} min="0" max="120" inputMode="numeric" />
            </Field>
          </div>
          <Field label="Anniversary"><input type="date" className="input" value={f.anniversary} onChange={set('anniversary')} /></Field>
        </section>

        <section className="card space-y-4 p-4">
          <h2 className="font-semibold">Referral</h2>
          {referrals.error && !referrals.data && <Retry message={referrals.error} onRetry={referrals.reload} />}
          <Field label="Referred by">
            <select className="input" value={f.referredById} onChange={set('referredById')}>
              <option value="">Select</option>
              {referralSources.map((source) => <option key={source.id} value={source.id}>{source.name}</option>)}
            </select>
          </Field>
          <div className="flex gap-2">
            <input className="input" value={referralDraft} onChange={(event) => setReferralDraft(event.target.value)} onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                addReferralSource()
              }
            }} maxLength={120} placeholder="Add a referral source" />
            <button type="button" className="btn-outline btn-sm" disabled={!referralDraft.trim() || addingReferral} onClick={addReferralSource}>
              <Plus size={14} /> Add new
            </button>
          </div>
        </section>

        <section className="card space-y-4 p-4">
          <h2 className="font-semibold">Contact details</h2>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Primary mobile *"><input className="input" value={f.primaryPhone} onChange={set('primaryPhone')} inputMode="tel" required maxLength={20} /></Field>
            <Field label="Secondary mobile"><input className="input" value={f.secondaryPhone} onChange={set('secondaryPhone')} inputMode="tel" maxLength={20} /></Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Email"><input className="input" type="email" value={f.email} onChange={set('email')} maxLength={120} /></Field>
            <Field label="Language preference"><input className="input" value={f.languagePreference} onChange={set('languagePreference')} maxLength={40} /></Field>
          </div>
          <Field label="Street address"><input className="input" value={f.street} onChange={set('street')} maxLength={120} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Locality"><input className="input" value={f.locality} onChange={set('locality')} maxLength={120} /></Field>
            <Field label="City"><input className="input" value={f.city} onChange={set('city')} maxLength={80} /></Field>
          </div>
          <Field label="Pincode"><input className="input" value={f.pincode} onChange={set('pincode')} inputMode="numeric" maxLength={10} /></Field>
        </section>

        <section className="card space-y-4 p-4">
          <h2 className="font-semibold">Medical history</h2>
          <Field label="Allergies" hint="Separate multiple allergies with commas">
            <textarea className="input" rows={2} value={f.allergies} onChange={set('allergies')} maxLength={1000} placeholder="e.g. Penicillin, Latex" />
          </Field>
          {conditions.error && !conditions.data && <Retry message={conditions.error} onRetry={conditions.reload} />}
          <PatientCatalogChips label="Medical history" listKey="medical-conditions" clinicId={clinicId} items={conditions.data?.items} selected={f.medicalHistory} onChange={setList('medicalHistory')} />
          <Field label="Past diseases" hint="Separate multiple conditions with commas">
            <textarea className="input" rows={2} value={f.pastDiseases.join(', ')} onChange={(event) => {
              const value = event.target.value
              setF((state) => ({ ...state, pastDiseases: value.split(',').map((item) => item.trim()).filter(Boolean) }))
            }} maxLength={1000} />
          </Field>
          <Field label="Other history"><textarea className="input" rows={3} value={f.otherHistory} onChange={set('otherHistory')} maxLength={1000} placeholder="Any other medical history details..." /></Field>
        </section>

        <section className="card space-y-4 p-4">
          <h2 className="font-semibold">Patient groups</h2>
          {groups.error && !groups.data && <Retry message={groups.error} onRetry={groups.reload} />}
          <PatientCatalogChips label="Groups" listKey="patient-groups" clinicId={clinicId} items={groups.data?.items} selected={f.groups} onChange={setList('groups')} />
        </section>

        <button className="btn-primary w-full" disabled={busy}>{busy ? 'Saving...' : 'Save patient'}</button>
      </form>
    </>
  )
}
