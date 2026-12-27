import { useState } from 'react'
import { api, setToken } from './api'

export default function Login({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    const body = JSON.stringify({ email, password })
    try {
      if (mode === 'register') {
        const reg = await api('/api/auth/register', { method: 'POST', body })
        if (reg.status === 409) return setError('Email already registered')
        if (!reg.ok) return setError('Use a valid email and a password of 8+ characters')
      }
      const res = await api('/api/auth/login', { method: 'POST', body })
      if (!res.ok) return setError('Invalid email or password')
      const data = await res.json()
      setToken(data.token)
      onLogin()
    } catch {
      setError('Could not reach the server')
    }
  }

  return (
    <div style={{ maxWidth: 360, margin: '4rem auto', padding: '0 1rem' }}>
      <h1>Job Application Tracker</h1>
      <h2>{mode === 'login' ? 'Log in' : 'Create account'}</h2>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <form onSubmit={submit} style={{ display: 'grid', gap: 8 }}>
        <input type="email" placeholder="Email" value={email}
               onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password (8+ characters)" value={password}
               onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">{mode === 'login' ? 'Log in' : 'Register'}</button>
      </form>
      <p>
        {mode === 'login' ? 'No account? ' : 'Already registered? '}
        <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}>
          {mode === 'login' ? 'Register' : 'Log in'}
        </button>
      </p>
    </div>
  )
}