import { useState } from 'react'
import { AlertTriangle, Shield, CheckCircle2, Loader2 } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'

const DISCLAIMER_TEXT = `Notice: This system uses Artificial Intelligence to support the due diligence review. AI-generated results may be inaccurate, incomplete, or misleading. Responsibility for audit results, their interpretation, and all decisions derived therefrom lies exclusively with the human reviewer. This tool does not replace qualified legal, tax, or financial advisory services.`

export function DisclaimerScreen() {
  const [accepted, setAccepted] = useState(false)
  const [isConfirming, setIsConfirming] = useState(false)
  const { confirmDisclaimer, user, logout } = useAuthStore()

  const handleConfirm = async () => {
    if (!accepted) return
    setIsConfirming(true)
    try {
      await confirmDisclaimer()
    } catch {
      setIsConfirming(false)
    }
  }

  return (
    <div className="disclaimer-overlay">
      {/* Backdrop */}
      <div className="absolute inset-0" style={{ background: 'rgba(8,8,6,0.97)' }} />

      {/* Gold ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212,160,23,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-[640px] animate-slide-up"
        style={{
          background: 'var(--color-bg-secondary)',
          border: '1px solid rgba(212,160,23,0.25)',
          borderRadius: '12px',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          className="px-8 py-6 flex items-start gap-4"
          style={{ borderBottom: '1px solid var(--color-border)' }}
        >
          <div
            className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(212,160,23,0.1)', border: '1px solid rgba(212,160,23,0.3)' }}
          >
            <Shield size={20} style={{ color: 'var(--color-accent)' }} />
          </div>
          <div>
            <h2
              className="font-display text-2xl font-semibold mb-1"
              style={{ color: 'var(--color-text-primary)' }}
            >
              Important Notice
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
              Please read and acknowledge before accessing the platform
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-6 space-y-5">
          {/* Welcome */}
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>
            Welcome,{' '}
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>
              {user?.fullName}
            </span>
            . Before you access the AI-DD Platform, you must acknowledge and accept the following
            disclaimer regarding the use of Artificial Intelligence in M&A due diligence.
          </p>

          {/* Disclaimer Box */}
          <div
            className="rounded-lg p-5"
            style={{
              background: 'rgba(212,160,23,0.05)',
              border: '1px solid rgba(212,160,23,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={15} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-accent)',
                }}
              >
                AI Disclaimer
              </span>
            </div>
            <p
              style={{
                fontSize: '0.875rem',
                lineHeight: 1.75,
                color: 'var(--color-text-secondary)',
                fontStyle: 'italic',
              }}
            >
              {DISCLAIMER_TEXT}
            </p>
          </div>

          {/* Key points */}
          <div className="space-y-2">
            {[
              'AI outputs require human review and approval before any action is taken',
              'All AI-generated content displays confidence levels, sources, and timestamps',
              'No AI output leaves the system without explicit human approval',
              'This platform does not replace qualified legal, tax, or financial advisors',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: 'var(--color-risk-low)' }}
                />
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                  {point}
                </span>
              </div>
            ))}
          </div>

          {/* Checkbox */}
          <label
            className="flex items-start gap-3 cursor-pointer group"
            style={{
              padding: '1rem',
              background: accepted ? 'rgba(22,163,74,0.06)' : 'var(--color-surface)',
              border: `1px solid ${accepted ? 'rgba(22,163,74,0.3)' : 'var(--color-border)'}`,
              borderRadius: '8px',
              transition: 'all 0.2s ease',
            }}
          >
            <div className="relative mt-0.5 flex-shrink-0">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="sr-only"
              />
              <div
                className="w-5 h-5 rounded flex items-center justify-center transition-all duration-150"
                style={{
                  background: accepted ? 'var(--color-risk-low)' : 'transparent',
                  border: `2px solid ${accepted ? 'var(--color-risk-low)' : 'var(--color-border)'}`,
                }}
              >
                {accepted && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </div>
            <span style={{ fontSize: '0.875rem', color: 'var(--color-text-primary)', lineHeight: 1.6 }}>
              I have read and understood the disclaimer. I acknowledge that AI-generated results
              are advisory only, and that I bear full responsibility for all due diligence decisions
              and their outcomes.
            </span>
          </label>
        </div>

        {/* Footer */}
        <div
          className="px-8 py-5 flex items-center justify-between"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <button
            onClick={logout}
            className="btn btn-ghost"
            style={{ fontSize: '0.85rem' }}
          >
            Sign out
          </button>

          <button
            onClick={handleConfirm}
            disabled={!accepted || isConfirming}
            className="btn btn-primary"
            style={{
              opacity: !accepted || isConfirming ? 0.4 : 1,
              cursor: !accepted || isConfirming ? 'not-allowed' : 'pointer',
              minWidth: '180px',
              justifyContent: 'center',
            }}
          >
            {isConfirming ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Confirming…
              </>
            ) : (
              <>
                <Shield size={16} />
                I Accept — Enter Platform
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
