import { useEffect, useState } from 'react'

const STATUSES = ['APPLIED', 'INTERVIEW', 'REJECTED', 'OFFER']
const emptyForm = { company: '', role: '', status: 'APPLIED', appliedOn: '' }

export default function App() {
  const [applications, setApplications] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const res = await fetch('/api/applications')
      if (!res.ok) throw new Error('Could not load applications')
      setApplications(await res.json())
      setError('')
    } catch (e) {
      setError(e.message)
    }
  }

  useEffect(() => { load() }, [])

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, appliedOn: form.appliedOn || null }),
    })
    if (!res.ok) {
      setError('Could not save. Check all fields.')
      return
    }
    setForm(emptyForm)
    load()
  }

  const handleDelete = async (id) => {
    await fetch(`/api/applications/${id}`, { method: 'DELETE' })
    load()
  }

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>Job Application Tracker</h1>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input name="company" placeholder="Company" value={form.company}
               onChange={handleChange} required />
        <input name="role" placeholder="Role" value={form.role}
               onChange={handleChange} required />
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input type="date" name="appliedOn" value={form.appliedOn}
               onChange={handleChange} />
        <button type="submit">Add</button>
      </form>

      <table style={{ width: '100%', marginTop: '1.5rem', textAlign: 'left' }}>
        <thead>
          <tr><th>Company</th><th>Role</th><th>Status</th><th>Applied</th><th></th></tr>
        </thead>
        <tbody>
          {applications.map((a) => (
            <tr key={a.id}>
              <td>{a.company}</td>
              <td>{a.role}</td>
              <td>{a.status}</td>
              <td>{a.appliedOn}</td>
              <td><button onClick={() => handleDelete(a.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}