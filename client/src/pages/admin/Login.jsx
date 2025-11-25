import { useState } from 'react'
import api from '../../api'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('admin@clickpro.store')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)
  const navigate = useNavigate()
  const submit = async (e) => {
    e.preventDefault()
    try {
      const r = await api.post('/auth/login', { email: email.trim().toLowerCase(), password: password })
      localStorage.setItem('token', r.data.token)
      navigate('/admin/dashboard')
    } catch (e) {
      setError(e?.response?.data?.message || 'Invalid credentials')
    }
  }
  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded-2xl bg-white dark:bg-gray-800 shadow">
      <h1 className="text-xl font-semibold mb-4">Admin Login</h1>
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={e=>{setEmail(e.target.value); setError('')}} className="w-full px-3 py-2 border rounded" placeholder="Email" />
        <div className="relative">
          <input type={showPw?'text':'password'} value={password} onChange={e=>{setPassword(e.target.value); setError('')}} className="w-full px-3 py-2 border rounded pr-10" placeholder="Password" />
          <button type="button" onClick={()=>setShowPw(v=>!v)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
              {showPw ? (
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
              ) : (
                <>
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7" />
                  <circle cx="12" cy="12" r="3" />
                  <line x1="2" y1="2" x2="22" y2="22" />
                </>
              )}
            </svg>
          </button>
        </div>
        {error && <div role="alert" aria-live="assertive" className="text-red-600 text-sm">{error}</div>}
        <button className="w-full px-3 py-2 rounded bg-brand-600 text-white">Login</button>
      </form>
    </div>
  )
}