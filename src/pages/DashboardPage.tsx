import { useState, useEffect } from 'react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import {
  TrendingUp, FileText, Clock, AlertTriangle,
  CheckCircle2, Circle, ArrowRight, Bot, Shield,
  Activity, Layers,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { cn } from '@/lib/utils'

// ─── Mock data ────────────────────────────────────────────────────────────────

const mockActivityData = [
  { month: 'Sep', documents: 12, findings: 4 },
  { month: 'Oct', documents: 28, findings: 9 },
  { month: 'Nov', documents: 19, findings: 7 },
  { month: 'Dec', documents: 35, findings: 14 },
  { month: 'Jan', documents: 41, findings: 18 },
  { month: 'Feb', documents: 53, findings: 22 },
  { month: 'Mar', documents: 68, findings: 31 },
]

const mockRiskData = [
  { name: 'Legal', high: 3, medium: 7, low: 12 },
  { name: 'Tax',   high: 1, medium: 4, low: 8 },
  { name: 'Finance', high: 2, medium: 9, low: 15 },
]

const mockProjects = [
  {
    id: 'proj_001',
    name: 'TechVentures GmbH',
    type: 'Share Deal',
    riskScore: 68,
    status: 'In Progress',
    workstreams: { legal: 75, tax: 40, finance: 60 },
    pending: 4,
    daysActive: 12,
  },
  {
    id: 'proj_002',
    name: 'MediCare AG',
    type: 'Asset Deal',
    riskScore: 42,
    status: 'Under Review',
    workstreams: { legal: 90, tax: 85, finance: 70 },
    pending: 1,
    daysActive: 28,
  },
  {
    id: 'proj_003',
    name: 'LogiFlow KG',
    type: 'Share Deal',
    riskScore: 81,
    status: 'Planning',
    workstreams: { legal: 20, tax: 10, finance: 15 },
    pending: 8,
    daysActive: 3,
  },
]

const mockAgents = [
  { name: 'Orchestrator', status: 'running',   task: 'Coordinating workstreams' },
  { name: 'Planning',     status: 'completed', task: 'Audit plan finalized' },
  { name: 'Legal',        status: 'running',   task: 'Analysing contract clauses' },
  { name: 'Tax',          status: 'idle',      task: 'Awaiting documents' },
  { name: 'Finance',      status: 'running',   task: 'Processing variance analysis' },
]

const pendingApprovals = [
  { id: 'h1', type: 'Query', content: 'Request details on change-of-control clause in Sec. 12.3 of main supply agreement', confidence: 88, workstream: 'Legal' },
  { id: 'h2', type: 'Finding', content: 'EBITDA margin dropped 14% YoY — potential normalisation adjustment required', confidence: 74, workstream: 'Finance' },
  { id: 'h3', type: 'Query', content: 'Confirm open tax audit years and status of any pending assessments', confidence: 91, workstream: 'Tax' },
]

// ─── Sub-components ───────────────────────────────────────────────────────────

function KPICard({ icon: Icon, label, value, sub, color }: {
  icon: React.ElementType; label: string; value: string | number; sub?: string; color?: string
}) {
  return (
    <div className="card animate-slide-up" style={{ animationDelay: '0.05s' }}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: (color || 'var(--color-accent)') + '18', border: `1px solid ${(color || 'var(--color-accent)')}30` }}>
          <Icon size={17} style={{ color: color || 'var(--color-accent)' }} />
        </div>
      </div>
      <div className="font-display font-semibold" style={{ fontSize: '1.75rem', color: 'var(--color-text-primary)', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '0.375rem', fontWeight: 500 }}>{label}</div>
      {sub && <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>{sub}</div>}
    </div>
  )
}

function RiskScore({ score }: { score: number }) {
  const color = score >= 70 ? 'var(--color-risk-high)' : score >= 45 ? 'var(--color-risk-medium)' : 'var(--color-risk-low)'
  const label = score >= 70 ? 'High Risk' : score >= 45 ? 'Medium Risk' : 'Low Risk'
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-8 h-8">
        <svg viewBox="0 0 36 36" className="w-8 h-8 -rotate-90">
          <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
          <circle
            cx="18" cy="18" r="14" fill="none"
            stroke={color} strokeWidth="4"
            strokeDasharray={`${(score / 100) * 87.96} 87.96`}
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div>
        <div style={{ fontSize: '0.9rem', fontWeight: 600, color }}>{score}</div>
        <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)' }}>{label}</div>
      </div>
    </div>
  )
}

function WorkstreamBar({ label, value }: { label: string; value: number }) {
  const color = value >= 80 ? 'var(--color-risk-low)' : value >= 50 ? 'var(--color-accent)' : 'var(--color-text-muted)'
  return (
    <div className="flex items-center gap-2">
      <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', width: 44, flexShrink: 0 }}>{label}</span>
      <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color }} />
      </div>
      <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', width: 30, textAlign: 'right' }}>{value}%</span>
    </div>
  )
}

function AgentStatusDot({ status }: { status: string }) {
  const map: Record<string, string> = {
    running: 'var(--color-accent)',
    completed: 'var(--color-risk-low)',
    idle: 'var(--color-text-muted)',
    error: 'var(--color-risk-high)',
  }
  return (
    <span
      className={cn('status-dot', status === 'running' && 'animate-pulse-soft')}
      style={{ background: map[status] || 'var(--color-text-muted)' }}
    />
  )
}

// Custom chart tooltip
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="card" style={{ padding: '0.625rem 0.875rem', fontSize: '0.8rem', minWidth: 120 }}>
      <div style={{ color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>{p.name}:</span>
          <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>{p.value}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export function DashboardPage() {
  const { user } = useAuthStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const isSeller = user?.role === 'seller'
  const isBuyer  = user?.role === 'buyer'

  return (
    <div className="space-y-7">
      {/* Welcome */}
      <div className="animate-fade-in">
        <h2 className="font-display font-medium" style={{ fontSize: '1.5rem', color: 'var(--color-text-primary)' }}>
          Good morning, <span style={{ color: 'var(--color-accent)', fontStyle: 'italic' }}>{user?.fullName?.split(' ')[0]}</span>
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
          {new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* KPIs */}
      {!isSeller && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard icon={Layers}      label="Active Projects"     value={3}    sub="1 in review phase" />
          <KPICard icon={FileText}    label="Documents Uploaded"  value={247}  sub="18 pending review" color="#0ea5e9" />
          <KPICard icon={Clock}       label="Pending Approvals"   value={pendingApprovals.length} sub="Awaiting your review" color="#f59e0b" />
          <KPICard icon={AlertTriangle} label="Open Risk Items"   value={6}    sub="3 high severity" color="var(--color-risk-high)" />
        </div>
      )}

      {/* Seller view: upload area shortcut */}
      {isSeller && (
        <div className="card-raised flex items-center justify-between">
          <div>
            <h3 style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>Upload Documents</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              Navigate to the Data Room to upload your documents and answer queries.
            </p>
          </div>
          <Link to="/documents" className="btn btn-primary flex-shrink-0">
            Go to Data Room <ArrowRight size={15} />
          </Link>
        </div>
      )}

      {/* Main grid */}
      {!isSeller && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Activity chart */}
          <div className="xl:col-span-2 card-raised">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-display font-medium" style={{ fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>
                  Platform Activity
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Documents processed & findings raised</p>
              </div>
              <span className="badge badge-gold">Last 7 months</span>
            </div>
            {mounted && (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={mockActivityData} margin={{ top: 5, right: 0, left: -30, bottom: 0 }}>
                  <defs>
                    <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="rgba(212,160,23,0.3)" />
                      <stop offset="95%" stopColor="rgba(212,160,23,0)" />
                    </linearGradient>
                    <linearGradient id="findGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="rgba(239,68,68,0.25)" />
                      <stop offset="95%" stopColor="rgba(239,68,68,0)" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="documents" name="documents" stroke="var(--color-accent)" strokeWidth={2} fill="url(#docGrad)" />
                  <Area type="monotone" dataKey="findings"  name="findings"  stroke="var(--color-risk-high)" strokeWidth={2} fill="url(#findGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Risk breakdown */}
          <div className="card-raised">
            <div className="mb-5">
              <h3 className="font-display font-medium" style={{ fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>
                Risk by Workstream
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Current project — TechVentures</p>
            </div>
            {mounted && (
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={mockRiskData} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="high"   name="High"   fill="rgba(239,68,68,0.75)"   radius={[3,3,0,0]} />
                  <Bar dataKey="medium" name="Medium" fill="rgba(245,158,11,0.75)"  radius={[3,3,0,0]} />
                  <Bar dataKey="low"    name="Low"    fill="rgba(34,197,94,0.75)"   radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
            <div className="flex items-center gap-4 mt-3">
              {[['High','var(--color-risk-high)'],['Medium','var(--color-risk-medium)'],['Low','var(--color-risk-low)']].map(([l,c]) => (
                <div key={l} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: c }} />
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Active projects */}
        {!isBuyer && (
          <div className="xl:col-span-2 card-raised">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-medium" style={{ fontSize: '1.1rem', color: 'var(--color-text-primary)' }}>
                Active Projects
              </h3>
              <Link to="/projects" className="btn btn-ghost" style={{ fontSize: '0.8rem', padding: '0.375rem 0.75rem' }}>
                All projects <ArrowRight size={13} />
              </Link>
            </div>
            <div className="space-y-3">
              {mockProjects.map((proj, i) => (
                <Link
                  key={proj.id}
                  to={`/projects/${proj.id}`}
                  className="block p-4 rounded-lg transition-all duration-150 hover:border-[rgba(255,255,255,0.12)] group"
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    animationDelay: `${i * 0.06}s`,
                    textDecoration: 'none',
                  }}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div style={{ fontWeight: 500, color: 'var(--color-text-primary)', fontSize: '0.9rem' }}>{proj.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.125rem' }}>
                        {proj.type} · {proj.daysActive} days active
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {proj.pending > 0 && (
                        <span className="badge badge-gold">{proj.pending} pending</span>
                      )}
                      <RiskScore score={proj.riskScore} />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <WorkstreamBar label="Legal"   value={proj.workstreams.legal} />
                    <WorkstreamBar label="Tax"     value={proj.workstreams.tax} />
                    <WorkstreamBar label="Finance" value={proj.workstreams.finance} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Right column: Agents + HITL */}
        <div className="space-y-5">
          {/* Agent status */}
          {!isSeller && !isBuyer && (
            <div className="card-raised">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-medium" style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                  AI Agent Status
                </h3>
                <Bot size={16} style={{ color: 'var(--color-accent)' }} />
              </div>
              <div className="space-y-2.5">
                {mockAgents.map((agent) => (
                  <div key={agent.name} className="flex items-center gap-2.5">
                    <AgentStatusDot status={agent.status} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{agent.name}</span>
                        <span
                          style={{
                            fontSize: '0.65rem',
                            color: agent.status === 'running' ? 'var(--color-accent)' : agent.status === 'completed' ? 'var(--color-risk-low)' : 'var(--color-text-muted)',
                            textTransform: 'uppercase',
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                          }}
                        >
                          {agent.status}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginTop: '0.1rem' }}>{agent.task}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pending HITL */}
          {(user?.role === 'admin' || user?.role === 'lead_advisor') && (
            <div className="card-raised">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-medium" style={{ fontSize: '1rem', color: 'var(--color-text-primary)' }}>
                  Pending Approvals
                </h3>
                <span className="badge badge-gold">{pendingApprovals.length}</span>
              </div>
              <div className="space-y-2.5">
                {pendingApprovals.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg"
                    style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="badge badge-neutral" style={{ fontSize: '0.6rem' }}>{item.workstream}</span>
                      <span className="badge badge-neutral" style={{ fontSize: '0.6rem' }}>{item.type}</span>
                      <span style={{ marginLeft: 'auto', fontSize: '0.65rem', color: 'var(--color-risk-low)' }}>
                        {item.confidence}% confidence
                      </span>
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                      {item.content}
                    </p>
                    <div className="flex items-center gap-2 mt-2.5">
                      <button className="btn btn-ghost" style={{ fontSize: '0.72rem', padding: '0.25rem 0.625rem', color: 'var(--color-risk-low)', borderColor: 'rgba(34,197,94,0.3)', gap: '0.3rem' }}>
                        <CheckCircle2 size={11} /> Approve
                      </button>
                      <button className="btn btn-ghost" style={{ fontSize: '0.72rem', padding: '0.25rem 0.625rem', color: 'var(--color-risk-high)', borderColor: 'rgba(239,68,68,0.3)', gap: '0.3rem' }}>
                        <Circle size={11} /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/planning" className="btn btn-ghost w-full justify-center mt-3" style={{ fontSize: '0.8rem' }}>
                View all <ArrowRight size={13} />
              </Link>
            </div>
          )}

          {/* Buyer: just show reports link */}
          {isBuyer && (
            <div className="card-raised text-center space-y-3">
              <Shield size={32} style={{ color: 'var(--color-accent)', margin: '0 auto' }} />
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                You have access to approved documents and reports shared by your advisor.
              </p>
              <Link to="/reports" className="btn btn-primary w-full justify-center">
                View Reports <ArrowRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* AI Disclaimer */}
      <div className="ai-disclaimer-banner animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <AlertTriangle size={14} style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: '0.1rem' }} />
        <p>
          <strong style={{ color: 'var(--color-accent)', fontWeight: 600 }}>AI Notice:</strong>{' '}
          All AI-generated content shown on this platform requires human review and approval before any action is taken.
          Confidence levels, source references, and timestamps are displayed on every AI output. No AI recommendation
          is acted upon without explicit human approval.
        </p>
      </div>
    </div>
  )
}
