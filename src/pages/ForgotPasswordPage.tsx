import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Loader2, CheckCircle2, ArrowLeft } from 'lucide-react'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    // TODO: POST /api/auth/forgot-password { email }
    setIsLoading(false)
    setSent(true)
  }

  return (
    <div className="dark min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--color-bg-primary)' }}>
      <div className="w-full max-w-[400px] animate-slide-up">
        <div className="text-center mb-8">
          <div className="logo-mark mx-auto mb-4" style={{ width: 40, height: 40, fontSize: '1.3rem' }}>A</div>
          <h1 className="font-display font-semibold mb-2" style={{ fontSize: '1.75rem', color: 'var(--color-text-primary)' }}>
            Reset Password
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Enter your email and we'll send you a reset link
          </p>
        </div>

        <div className="card-raised">
          {sent ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto" style={{ background: 'var(--color-risk-low-bg)', border: '1px solid rgba(34,197,94,0.3)' }}>
                <CheckCircle2 size={24} style={{ color: 'var(--color-risk-low)' }} />
              </div>
              <div>
                <p style={{ fontWeight: 500, color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>Check your inbox</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  If an account exists for <strong>{email}</strong>, you'll receive a password reset link shortly.
                </p>
              </div>
              <Link to="/login" className="btn btn-ghost w-full justify-center" style={{ marginTop: '1rem' }}>
                <ArrowLeft size={15} /> Back to Sign In
              </Link>
            </div>
          ) : (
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
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary w-full justify-center"
                style={{ padding: '0.75rem', fontSize: '0.9rem', opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : 'Send Reset Link'}
              </button>
            </form>
          )}
        </div>

        {!sent && (
          <p className="mt-5 text-center" style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            <Link to="/login" className="flex items-center justify-center gap-1.5" style={{ color: 'var(--color-accent)' }}>
              <ArrowLeft size={14} /> Back to Sign In
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}
