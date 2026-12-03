import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogin } from '../hooks/useApi'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../lib/utils'
import toast from 'react-hot-toast'
import Spinner from '../components/ui/Spinner'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const loginMutation = useLogin()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const data = await loginMutation.mutateAsync(form)
      if (data.role !== 'ADMIN') {
        setError('This account does not have admin access.')
        return
      }
      login(
        { userId: data.userId, name: data.name, email: data.email, role: data.role },
        data.token
      )
      toast.success(`Welcome back, ${data.name}`)
      navigate('/admin')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-950">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="w-9 h-9 bg-navy-700 rounded flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-sm">K</span>
          </div>
          <h1 className="text-xl font-bold text-white mb-1">Admin sign in</h1>
          <p className="text-sm text-gray-400">Restricted access — KaroBiz staff only</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div>
            <label className="label text-gray-300">Email address</label>
            <input
              className="input"
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
              autoFocus
            />
          </div>
          <div>
            <label className="label text-gray-300">Password</label>
            <input
              className="input"
              type="password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              required
            />
          </div>

          {error && (
            <div className="bg-red-950 border border-red-800 text-red-300 text-sm px-3 py-2 rounded">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary w-full py-3 flex items-center justify-center gap-2"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending && <Spinner size="sm" />}
            Sign in
          </button>
        </form>
      </div>
    </div>
  )
}