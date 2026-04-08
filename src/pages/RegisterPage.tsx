import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, AlertCircle, Shield } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import type { UserRole } from '@/types'

const ROLE_OPTIONS: { value: UserRole; label: string; description: string }[] = [
  { value: 'lead_advisor', label: 'Lead Advisor',   description: 'Creates and manages projects, approves all communications' },
  { value: 'team_advisor', label: 'Team Advisor',   description: 'Works on assigned workstreams' },
  { value: 'seller',       label: 'Seller',         description: 'Uploads documents and answers queries' },
  { value: 'buyer',        label: 'Buyer / Investor', description: 'Views approved documents and reports' },
]

export function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    firmName: '',
    role: 'lead_advisor' as UserRole,
  })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const { register, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    try {
      await register({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        firmName: form.firmName || undefined,
        role: form.role,
      })
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.')
    }
  }

  return (
    <div className="dark min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--color-bg-primary)' }}>
      <div className="w-full max-w-[480px] animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="logo-mark mx-auto mb-4" style={{ width: 40, height: 40, fontSize: '1.3rem' }}>A</div>
          <h1 className="font-display font-semibold mb-2" style={{ fontSize: '1.75rem', color: 'var(--color-text-primary)' }}>
            Request Access
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Create your account to access AI-DD Platform
          </p>
        </div>

        <div className="card-raised">
          {error && (
            <div className="flex items-center gap-2.5 p-3 rounded-lg mb-5" style={{ background: 'var(--color-risk-high-bg)', border: '1px solid rgba(239,68,68,0.3)' }}>
              <AlertCircle size={15} style={{ color: 'var(--color-risk-high)', flexShrink: 0 }} />
              <p style={{ fontSize: '0.875rem', color: 'var(--color-risk-high)' }}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="label">Full Name</label>
                <input type="text" className="input" placeholder="Alexandra Meier" value={form.fullName} onChange={set('fullName')} required />
              </div>
              <div className="col-span-2">
                <label className="label">Email Address</label>
                <input type="email" className="input" placeholder="you@firm.com" value={form.email} onChange={set('email')} required autoComplete="email" />
              </div>
              <div className="col-span-2">
                <label className="label">Firm / Organisation (Optional)</label>
                <input type="text" className="input" placeholder="Bergmann & Partner GmbH" value={form.firmName} onChange={set('firmName')} />
              </div>
            </div>

            {/* Role selector */}
            <div>
              <label className="label">Role</label>
              <div className="space-y-2">
                {ROLE_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all"
                    style={{
                      background: form.role === opt.value ? 'var(--color-accent-dim)' : 'var(--color-surface)',
                      border: `1px solid ${form.role === opt.value ? 'rgba(212,160,23,0.4)' : 'var(--color-border)'}`,
                    }}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={opt.value}
                      checked={form.role === opt.value}
                      onChange={set('role')}
                      className="mt-0.5 accent-[var(--color-accent)]"
                    />
                    <div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{opt.label}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '0.125rem' }}>{opt.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input"
                  style={{ paddingRight: '2.75rem' }}
                  placeholder="Min. 8 characters"
                  value={form.password}
                  onChange={set('password')}
                  required
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="label">Confirm Password</label>
              <input
                type="password"
                className="input"
                placeholder="Repeat password"
                value={form.confirmPassword}
                onChange={set('confirmPassword')}
                required
                autoComplete="new-password"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full justify-center"
              style={{ padding: '0.75rem 1rem', fontSize: '0.9rem', opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? <><Loader2 size={16} className="animate-spin" /> Creating account…</> : 'Create Account'}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center" style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-accent)' }}>Sign in</Link>
        </p>

        {/* Security note */}
        <div className="mt-4 flex items-center justify-center gap-2" style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
          <Shield size={12} />
          <span>EU-hosted · Encrypted · GDPR Compliant</span>
        </div>
      </div>
    </div>
  )
}
