import { useEffect, useState } from 'react'
import { api, clearToken, getToken } from './api'
import Login from './Login.jsx'

const STATUSES = ['APPLIED', 'INTERVIEW', 'REJECTED', 'OFFER']
const emptyForm = { company: '', role: '', status: 'APPLIED', appliedOn: '' }

function Tracker({ onLogout }) {
  const [applications, setApplications] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const load = async () => {
    try {
      const res = await api('/api/applications')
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
    const url = editingId ? `/api/applications/${editingId}` : '/api/applications'
    const res = await api(url, {
      method: editingId ? 'PUT' : 'POST',
      body: JSON.stringify({ ...form, appliedOn: form.appliedOn || null }),
    })
    if (!res.ok) {
      setError('Could not save. Check all fields.')
      return
    }
    setForm(emptyForm)
    setEditingId(null)
    setError('')
    load()
  }

  const startEdit = (a) => {
    setEditingId(a.id)
    setForm({
      company: a.company,
      role: a.role,
      status: a.status,
      appliedOn: a.appliedOn || '',
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const changeStatus = async (a, status) => {
    await api(`/api/applications/${a.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        company: a.company,
        role: a.role,
        status,
        appliedOn: a.appliedOn,
      }),
    })
    load()
  }

  const handleDelete = async (id) => {
    await api(`/api/applications/${id}`, { method: 'DELETE' })
    if (editingId === id) cancelEdit()
    load()
  }

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Job Application Tracker</h1>
        <button onClick={onLogout}>Log out</button>
      </div>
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
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        {editingId && <button type="button" onClick={cancelEdit}>Cancel</button>}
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
              <td>
                <select value={a.status} onChange={(e) => changeStatus(a, e.target.value)}>
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </td>
              <td>{a.appliedOn}</td>
              <td>
                <button onClick={() => startEdit(a)}>Edit</button>{' '}
                <button onClick={() => handleDelete(a.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!getToken())

  useEffect(() => {
    const onUnauthorized = () => setLoggedIn(false)
    window.addEventListener('unauthorized', onUnauthorized)
    return () => window.removeEventListener('unauthorized', onUnauthorized)
  }, [])

  const logout = () => {
    clearToken()
    setLoggedIn(false)
  }

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />
  return <Tracker onLogout={logout} />
}