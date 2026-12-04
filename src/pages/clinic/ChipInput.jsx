import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import api from '../../lib/api'
import { useDebounced } from '../../lib/useApi'

/**
 * A list of short texts shown as chips. With `category` it suggests earlier entries
 * (the same suggestion lists as the desktop clinic system) and remembers new ones.
 */
export default function ChipInput({ label, value, onChange, category, placeholder = 'Type here', disabled = false }) {
  const [text, setText] = useState('')
  const q = useDebounced(text.trim(), 250)
  const [options, setOptions] = useState([])

  useEffect(() => {
    if (!category || disabled || !q) {
      setOptions([])
      return undefined
    }
    let off = false
    api
      .get('/api/clinic/note-lookups', { params: { category, search: q } })
      .then((r) => !off && setOptions(r.data.lookups.map((l) => l.name)))
      .catch(() => {})
    return () => {
      off = true
    }
  }, [q, category, disabled])

  const add = (name) => {
    const n = String(name).trim()
    if (!n || value.some((v) => v.toLowerCase() === n.toLowerCase())) return
    onChange([...value, n])
    setText('')
    setOptions([])
    if (category && !options.some((o) => o.toLowerCase() === n.toLowerCase())) {
      api.post('/api/clinic/note-lookups', { category, name: n }).catch(() => {})
    }
  }
  const suggestions = options.filter((o) => !value.some((v) => v.toLowerCase() === o.toLowerCase())).slice(0, 6)

  return (
    <div>
      <span className="label">{label}</span>
      {value.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {value.map((v) => (
            <span key={v} className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-sm">
              {v}
              {!disabled && (
                <button type="button" onClick={() => onChange(value.filter((x) => x !== v))} aria-label={`Remove ${v}`}><X size={14} /></button>
              )}
            </span>
          ))}
        </div>
      )}
      {!disabled && (
        <>
          <div className="flex gap-2">
            <input
              className="input"
              value={text}
              placeholder={placeholder}
              maxLength={200}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  add(text)
                }
              }}
            />
            <button type="button" className="btn-outline btn-sm" onClick={() => add(text)}>Add</button>
          </div>
          {suggestions.length > 0 && (
            <ul className="mt-1 divide-y divide-border border border-border bg-white">
              {suggestions.map((o) => (
                <li key={o}><button type="button" className="w-full p-2.5 text-left text-sm hover:bg-secondary" onClick={() => add(o)}>{o}</button></li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}
