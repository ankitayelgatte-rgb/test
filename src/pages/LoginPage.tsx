import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2, AlertCircle, Shield } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const { login, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await login({ email, password })
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.')
    }
  }

  const demoAccounts = [
    { email: 'admin@aidd.com', password: 'admin123', role: 'Administrator' },
    { email: 'lead@aidd.com',  password: 'lead123',  role: 'Lead Advisor' },
    { email: 'seller@aidd.com', password: 'seller123', role: 'Seller' },
    { email: 'buyer@aidd.com',  password: 'buyer123',  role: 'Buyer' },
  ]

  return (
    <div
      className="dark min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)' }}
    >
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex flex-col justify-between w-[480px] p-12 relative overflow-hidden"
        style={{ background: 'var(--color-bg-secondary)', borderRight: '1px solid var(--color-border)' }}
      >
        {/* Ambient gold glow */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-20 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(212,160,23,0.05) 0%, transparent 70%)' }}
        />

        {/* Logo */}
        <div className="logo-placeholder relative z-10">
          <div className="logo-mark" style={{ width: 40, height: 40, fontSize: '1.3rem' }}>A</div>
          <div>
            <div className="font-display font-semibold" style={{ color: 'var(--color-text-primary)', fontSize: '1.1rem' }}>
              AI-DD Platform
            </div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
              M&amp;A Due Diligence
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="relative z-10 space-y-6">
          <div>
            <div
              className="badge badge-gold mb-4"
              style={{ fontSize: '0.65rem' }}
            >
              Sell-Side M&amp;A Platform
            </div>
            <h1
              className="font-display font-medium leading-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)', color: 'var(--color-text-primary)' }}
            >
              AI-Powered Due Diligence,{' '}
              <span style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>
                Human-Controlled.
              </span>
            </h1>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, fontSize: '0.9rem' }}>
              Accelerate your M&amp;A due diligence with multi-agent AI across Legal, Tax, and
              Finance — while maintaining full human oversight at every step.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-3">
            {[
              'Multi-agent AI analysis across all workstreams',
              'Human-in-the-Loop approval on every output',
              'EU-hosted, GDPR compliant, encrypted at rest',
              'Professional Word reports in hours, not weeks',
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3">
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: 'var(--color-accent)' }}
                />
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Security badge */}
        <div
          className="relative z-10 flex items-center gap-2 p-3 rounded-lg"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        >
          <Shield size={16} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
          <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>
            Data hosted on Google Cloud EU (Frankfurt) · TLS encrypted · GDPR compliant
          </span>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12">
        {/* Mobile logo */}
        <div className="lg:hidden mb-8 text-center">
          <div className="font-display font-semibold text-2xl" style={{ color: 'var(--color-text-primary)' }}>
            AI-DD Platform
          </div>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            M&amp;A Due Diligence
          </div>
        </div>

        <div className="w-full max-w-[400px] animate-fade-in">
          <div className="mb-8">
            <h2
              className="font-display font-semibold mb-2"
              style={{ fontSize: '1.75rem', color: 'var(--color-text-primary)' }}
            >
              Welcome back
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Sign in to access your due diligence workspace
            </p>
          </div>

          {error && (
            <div
              className="flex items-center gap-2.5 p-3 rounded-lg mb-5"
              style={{ background: 'var(--color-risk-high-bg)', border: '1px solid rgba(239,68,68,0.3)' }}
            >
              <AlertCircle size={15} style={{ color: 'var(--color-risk-high)', flexShrink: 0 }} />
              <p style={{ fontSize: '0.875rem', color: 'var(--color-risk-high)' }}>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email Address</label>
              <input
                type="email"
                className="input"
                placeholder="you@firm.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label" style={{ marginBottom: 0 }}>Password</label>
                <Link
                  to="/forgot-password"
                  style={{ fontSize: '0.78rem', color: 'var(--color-accent)' }}
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input"
                  style={{ paddingRight: '2.75rem' }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full justify-center mt-2"
              style={{ padding: '0.75rem 1rem', fontSize: '0.9rem', opacity: isLoading ? 0.7 : 1 }}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 text-center" style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            No account?{' '}
            <Link to="/register" style={{ color: 'var(--color-accent)' }}>
              Request access
            </Link>
          </div>

          {/* Demo credentials */}
          <div
            className="mt-8 rounded-lg overflow-hidden"
            style={{ border: '1px solid var(--color-border)' }}
          >
            <div
              className="px-4 py-2.5"
              style={{
                background: 'var(--color-surface)',
                borderBottom: '1px solid var(--color-border)',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
              }}
            >
              Demo Accounts
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {demoAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email)
                    setPassword(acc.password)
                    setError('')
                  }}
                  className="w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[var(--color-surface)]"
                >
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-primary)', fontWeight: 500 }}>
                      {acc.role}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', fontFamily: 'DM Mono, monospace' }}>
                      {acc.email}
                    </div>
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-accent)' }}>Use →</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
