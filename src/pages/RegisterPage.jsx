import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useRegister, useVerifyOtp, useResendOtp } from '../hooks/useApi'
import { useAuth } from '../context/AuthContext'
import { getErrorMessage } from '../lib/utils'
import toast from 'react-hot-toast'
import Spinner from '../components/ui/Spinner'

const RESEND_COOLDOWN_SECONDS = 60

export default function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const registerMutation = useRegister()
  const verifyMutation = useVerifyOtp()
  const resendMutation = useResendOtp()

  const [step, setStep] = useState('details') // 'details' | 'otp'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [cooldown, setCooldown] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    if (cooldown <= 0) return
    timerRef.current = setTimeout(() => setCooldown(c => c - 1), 1000)
    return () => clearTimeout(timerRef.current)
  }, [cooldown])

  async function handleDetailsSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      await registerMutation.mutateAsync(form)
      toast.success(`Verification code sent to ${form.email}`)
      setStep('otp')
      setCooldown(RESEND_COOLDOWN_SECONDS)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  async function handleOtpSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const data = await verifyMutation.mutateAsync({ email: form.email, otp })
      login(
        { userId: data.userId, name: data.name, email: data.email, role: data.role },
        data.token
      )
      toast.success('Account created! Set up your business profile.')
      navigate('/dashboard')
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  async function handleResend() {
    setError('')
    try {
      await resendMutation.mutateAsync({ email: form.email })
      toast.success('A new code has been sent')
      setCooldown(RESEND_COOLDOWN_SECONDS)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-7 h-7 bg-navy-700 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs">K</span>
            </div>
            <span className="font-bold text-sm text-gray-900">KaroBiz</span>
          </Link>

          {step === 'details' ? (
            <>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Create your account</h1>
              <p className="text-sm text-gray-500">
                Already on KaroBiz?{' '}
                <Link to="/login" className="text-ember-500 font-medium hover:text-ember-600">
                  Sign in
                </Link>
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900 mb-1">Verify your email</h1>
              <p className="text-sm text-gray-500">
                Enter the 6-digit code sent to <span className="font-medium text-gray-700">{form.email}</span>
              </p>
            </>
          )}
        </div>

        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} className="space-y-4">
            <div>
              <label className="label">Full name</label>
              <input
                className="input"
                placeholder="Ramesh Agarwal"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="label">Email address</label>
              <input
                className="input"
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                className="input"
                type="password"
                placeholder="Min. 8 characters"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                required
                minLength={8}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full py-3 flex items-center justify-center gap-2"
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending && <Spinner size="sm" />}
              Send verification code
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} className="space-y-4">
            <div>
              <label className="label">Verification code</label>
              <input
                className="input tracking-[0.4em] text-center text-lg font-semibold"
                inputMode="numeric"
                pattern="\d{6}"
                maxLength={6}
                placeholder="000000"
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                required
                autoFocus
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full py-3 flex items-center justify-center gap-2"
              disabled={verifyMutation.isPending || otp.length !== 6}
            >
              {verifyMutation.isPending && <Spinner size="sm" />}
              Verify & create account
            </button>

            <div className="text-center text-sm text-gray-500">
              {cooldown > 0 ? (
                <span>Resend code in {cooldown}s</span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resendMutation.isPending}
                  className="text-ember-500 font-medium hover:text-ember-600 disabled:opacity-50"
                >
                  {resendMutation.isPending ? 'Sending…' : 'Resend code'}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => { setStep('details'); setError(''); setOtp('') }}
              className="w-full text-center text-xs text-gray-400 hover:text-gray-600"
            >
              Use a different email
            </button>
          </form>
        )}

        <p className="text-xs text-gray-400 mt-6 text-center">
          By registering you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  )
}