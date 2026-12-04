import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLogin } from '../hooks/useApi'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../lib/utils'
import toast from 'react-hot-toast'
import Spinner from '../components/ui/Spinner'
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react'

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
    <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-gray-950 flex flex-col justify-center px-4 py-12">
      <div className="w-full max-w-md mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-200 hover:text-white mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to KaroBiz marketplace
        </Link>

        <div className="bg-white rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
          <div className="bg-navy-900 px-6 py-5 border-b border-navy-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-ember-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                K
              </div>
              <div>
                <h1 className="text-base font-bold text-white leading-tight">KaroBiz Admin Portal</h1>
                <p className="text-xs text-blue-200">Verification &amp; Platform Operations</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" /> Staff Only
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="label">Admin Email</label>
              <input
                className="input"
                type="email"
                placeholder="admin@karobiz.in"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                autoFocus
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                placeholder="Enter admin password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-3 py-2.5 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full py-3 flex items-center justify-center gap-2 rounded-xl"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? <Spinner size="sm" /> : <Lock className="w-4 h-4" />}
              Sign in to Admin Console
            </button>

            <p className="text-[11px] text-gray-400 text-center pt-1">
              Non-admin accounts are rejected automatically.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
