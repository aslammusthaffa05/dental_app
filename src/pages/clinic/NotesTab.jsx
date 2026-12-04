import { useState } from 'react'
import toast from 'react-hot-toast'
import api, { errorMessage } from '../../lib/api'
import { useApi } from '../../lib/useApi'
import { useAuth } from '../../context/AuthContext'
import { Modal, Spinner } from '../../components/ui'
import { useClinic } from './ClinicContext'
import ChipInput from './ChipInput'
import { Empty, Field, Retry, dateIST } from './kit'

const EMPTY = { chiefComplaints: [], observations: [], diagnoses: [], investigations: [], notes: '' }

function NoteModal({ patientId, note, clinicId, onClose, onDone }) {
  const [f, setF] = useState(note ? { chiefComplaints: note.chief_complaints || [], observations: note.observations || [], diagnoses: note.diagnoses || [], investigations: note.investigations || [], notes: note.notes || '' } : EMPTY)
  const [busy, setBusy] = useState(false)
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }))

  const save = async () => {
    setBusy(true)
    try {
      if (note) await api.put(`/api/clinic/notes/${note.note_id}`, f)
      else await api.post(`/api/clinic/patients/${encodeURIComponent(patientId)}/notes`, { ...f, clinicId })
      toast.success('Note saved')
      onDone()
    } catch (e) {
      toast.error(errorMessage(e))
      setBusy(false)
    }
  }

  return (
    <Modal title={note ? 'Edit clinical note' : 'New clinical note'} onClose={onClose}>
      <div className="space-y-4">
        <ChipInput label="Chief complaints" category="complaint" value={f.chiefComplaints} onChange={set('chiefComplaints')} placeholder="e.g. Tooth pain" />
        <ChipInput label="Observations" category="observation" value={f.observations} onChange={set('observations')} placeholder="e.g. Swelling" />
        <ChipInput label="Diagnosis" category="diagnosis" value={f.diagnoses} onChange={set('diagnoses')} placeholder="e.g. Pulpitis" />
        <ChipInput label="Investigations" category="investigation" value={f.investigations} onChange={set('investigations')} placeholder="e.g. IOPA X-ray" />
        <Field label="Notes"><textarea className="input" rows={3} maxLength={3000} value={f.notes} onChange={(e) => set('notes')(e.target.value)} /></Field>
        <button className="btn-primary w-full" disabled={busy} onClick={save}>{busy ? 'Saving...' : 'Save note'}</button>
      </div>
    </Modal>
  )
}

const Block = ({ title, items }) =>
  items?.length ? (
    <p className="mt-1.5 text-sm"><span className="text-xs uppercase tracking-wider text-ink-500">{title}: </span>{items.join(', ')}</p>
  ) : null

export default function NotesTab({ patientId }) {
  const { canClinical } = useAuth()
  const { clinicId } = useClinic()
  const { data, loading, error, reload } = useApi(`/api/clinic/patients/${encodeURIComponent(patientId)}/notes`)
  const [editing, setEditing] = useState(null) // 'new' | note
  const [confirm, setConfirm] = useState('')

  const remove = async (id) => {
    try {
      await api.delete(`/api/clinic/notes/${id}`)
      setConfirm('')
      reload()
    } catch (e) {
      toast.error(errorMessage(e))
    }
  }

  if (loading && !data) return <Spinner label="Loading notes..." />
  if (error && !data) return <Retry message={error} onRetry={reload} />

  return (
    <>
      {canClinical && <button className="btn-primary mb-3 w-full" onClick={() => setEditing('new')}>Add clinical note</button>}
      {data.notes.length === 0 ? <Empty text="No clinical notes yet." /> : (
        <ul className="space-y-3">
          {data.notes.map((n) => (
            <li key={n.note_id} className="card p-4">
              <p className="text-sm font-semibold">{dateIST(n.date)} <span className="font-normal text-ink-500">· {n.doctor_name}</span></p>
              <Block title="Complaints" items={n.chief_complaints} />
              <Block title="Observations" items={n.observations} />
              <Block title="Diagnosis" items={n.diagnoses} />
              <Block title="Investigations" items={n.investigations} />
              {n.notes && <p className="mt-2 whitespace-pre-wrap rounded bg-secondary p-2.5 text-sm">{n.notes}</p>}
              {canClinical && (
                <div className="mt-3 flex gap-2">
                  <button className="btn-outline btn-sm" onClick={() => setEditing(n)}>Edit</button>
                  {confirm === n.note_id ? (
                    <button className="btn-danger btn-sm" onClick={() => remove(n.note_id)}>Tap again to delete</button>
                  ) : (
                    <button className="btn-ghost btn-sm" onClick={() => setConfirm(n.note_id)}>Delete</button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {editing && <NoteModal patientId={patientId} note={editing === 'new' ? null : editing} clinicId={clinicId} onClose={() => setEditing(null)} onDone={() => { setEditing(null); reload() }} />}
    </>
  )
}
