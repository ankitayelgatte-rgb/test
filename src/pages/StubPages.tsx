// ─── Stub pages — to be fully implemented in Days 2–7 ────────────────────────
// Each page is scaffolded with the correct structure and placeholder content.

import { Construction, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function ComingSoonPage({ title, day, description }: { title: string; day: number; description: string }) {
  return (
    <div className="space-y-6">
      <div>
        <span className="badge badge-gold mb-3">Day {day} Deliverable</span>
        <h2 className="font-display font-medium" style={{ fontSize: '1.75rem', color: 'var(--color-text-primary)' }}>
          {title}
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>{description}</p>
      </div>

      <div
        className="card-raised flex flex-col items-center justify-center text-center py-16"
        style={{ border: '1px dashed rgba(255,255,255,0.1)' }}
      >
        <Construction size={40} style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }} />
        <h3 className="font-display font-medium text-xl" style={{ color: 'var(--color-text-primary)' }}>
          Under Construction
        </h3>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', marginTop: '0.5rem', maxWidth: 400 }}>
          This module is scheduled for Day {day} of development. The full implementation will follow
          the specification in the work plan.
        </p>
        <Link to="/dashboard" className="btn btn-ghost mt-6">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  )
}

export function ProjectsPage() {
  return <ComingSoonPage title="Project Management" day={2} description="Deal workspaces, KPI overviews, project creation with full legal and deal structure fields." />
}

export function ProjectDetailPage() {
  return <ComingSoonPage title="Deal Workspace" day={2} description="Workstream tabs (Legal, Tax, Finance), team management, module status indicators, project settings." />
}

export function DocumentsPage() {
  return <ComingSoonPage title="Document Management & VDR" day={3} description="Folder tree, file upload with OCR, status workflow, full-text search, VDR access control, audit log." />
}

export function PlanningPage() {
  return <ComingSoonPage title="AI Planning & Agents" day={4} description="5-step planning wizard, audit plan review, HITL approval queue, agent status dashboard." />
}

export function RequestListPage() {
  return <ComingSoonPage title="Request List" day={4} description="Editable request list with inline status/priority controls, workstream filters, Excel export." />
}

export function FinancialPage() {
  return <ComingSoonPage title="Financial Analysis" day={5} description="Financial data import, timeline chart, Level 1 variance analysis, Level 2 benchmark comparison." />
}

export function ReportsPage() {
  return <ComingSoonPage title="Reports" day={6} description="Detailed reports, executive summary editor, consolidated report, Word export triggers, Red Flag Board." />
}

export function LearningPage() {
  return <ComingSoonPage title="Learning System" day={7} description="Per-project knowledge base, anonymised cross-project stats, self-improvement suggestions." />
}

export function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h2 className="font-display font-medium" style={{ fontSize: '1.75rem', color: 'var(--color-text-primary)' }}>
          Settings
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
          Account preferences and platform configuration
        </p>
      </div>

      <div className="card-raised space-y-5">
        <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>Account</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="label">Full Name</label>
            <input type="text" className="input" defaultValue="Alexandra Meier" />
          </div>
          <div>
            <label className="label">Email Address</label>
            <input type="email" className="input" defaultValue="admin@aidd.com" />
          </div>
          <div>
            <label className="label">Firm / Organisation</label>
            <input type="text" className="input" defaultValue="AI-DD Advisory GmbH" />
          </div>
        </div>
        <div className="flex justify-end">
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </div>

      <div className="card-raised space-y-4">
        <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>Logo Configuration</h3>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
          Upload your firm logo. It will appear on every page and all exported reports.
        </p>
        <div
          className="flex flex-col items-center justify-center py-10 rounded-lg"
          style={{ border: '2px dashed rgba(255,255,255,0.1)', cursor: 'pointer' }}
        >
          <div className="logo-mark mb-3" style={{ width: 48, height: 48, fontSize: '1.5rem' }}>A</div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>Click to upload logo</p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.25rem' }}>PNG, SVG — max 2MB</p>
        </div>
      </div>

      <div className="card-raised space-y-4">
        <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>Security</h3>
        <div>
          <label className="label">Current Password</label>
          <input type="password" className="input" placeholder="••••••••" />
        </div>
        <div>
          <label className="label">New Password</label>
          <input type="password" className="input" placeholder="Min. 8 characters" />
        </div>
        <div className="flex justify-end">
          <button className="btn btn-primary">Update Password</button>
        </div>
      </div>
    </div>
  )
}
