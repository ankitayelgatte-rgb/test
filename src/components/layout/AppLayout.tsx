import { useState } from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, FolderOpen, FileText, Bot, List,
  BarChart3, BookOpen, Settings, LogOut, ChevronDown,
  Bell, Menu, X, AlertTriangle, TrendingUp, Lightbulb,
  Shield,
} from 'lucide-react'
import { useAuthStore, ROLE_LABELS, ROLE_COLORS } from '@/store/authStore'
import { getInitials } from '@/lib/utils'
import type { UserRole } from '@/types'

// ─── Navigation config ────────────────────────────────────────────────────────

interface NavItem {
  to: string
  icon: React.ElementType
  label: string
  roles?: UserRole[]
  badge?: string
}

const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard',  icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/projects',   icon: FolderOpen,      label: 'Projects',  roles: ['admin', 'lead_advisor', 'team_advisor'] },
  { to: '/documents',  icon: FileText,         label: 'Data Room' },
  { to: '/planning',   icon: Bot,              label: 'AI Planning', roles: ['admin', 'lead_advisor', 'team_advisor'] },
  { to: '/requests',   icon: List,             label: 'Request List', roles: ['admin', 'lead_advisor', 'team_advisor', 'seller'] },
  { to: '/financial',  icon: TrendingUp,       label: 'Financial',  roles: ['admin', 'lead_advisor', 'team_advisor'] },
  { to: '/reports',    icon: BarChart3,        label: 'Reports' },
  { to: '/learning',   icon: Lightbulb,        label: 'Learning',   roles: ['admin', 'lead_advisor'] },
]

const BOTTOM_NAV: NavItem[] = [
  { to: '/settings', icon: Settings, label: 'Settings' },
]

// ─── Sidebar ──────────────────────────────────────────────────────────────────

function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const visibleNav = NAV_ITEMS.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role))
  )

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div
          className="flex items-center gap-3 px-4 py-4"
          style={{ borderBottom: '1px solid var(--color-border)', minHeight: 64 }}
        >
          <div className="logo-mark">A</div>
          <div className="min-w-0">
            <div
              className="font-display font-semibold text-sm leading-tight truncate"
              style={{ color: 'var(--color-text-primary)' }}
            >
              AI-DD Platform
            </div>
            <div
              className="text-xs truncate"
              style={{ color: 'var(--color-text-muted)', fontSize: '0.7rem' }}
            >
              M&amp;A Due Diligence
            </div>
          </div>
          <button
            onClick={onClose}
            className="ml-auto lg:hidden p-1 rounded"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Logo placeholder for firm */}
        {user?.firmName && (
          <div
            className="mx-3 mt-3 px-3 py-2 rounded-md flex items-center gap-2"
            style={{
              background: 'var(--color-surface)',
              border: '1px dashed rgba(255,255,255,0.1)',
            }}
          >
            <div
              className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--color-accent-dim)', fontSize: '0.65rem', color: 'var(--color-accent)', fontWeight: 700 }}
            >
              {user.firmName[0]}
            </div>
            <span
              className="text-xs truncate"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {user.firmName}
            </span>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          <div
            className="px-3 mb-2"
            style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}
          >
            Navigation
          </div>

          {visibleNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              <item.icon size={16} />
              <span>{item.label}</span>
              {item.badge && (
                <span
                  className="ml-auto badge badge-gold text-xs"
                  style={{ fontSize: '0.6rem', padding: '0.1rem 0.4rem' }}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom nav */}
        <div className="px-3 pb-2 space-y-0.5" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '0.5rem' }}>
          {BOTTOM_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={16} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* User profile */}
        <div
          className="px-3 py-3"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <button
            className="w-full flex items-center gap-2.5 p-2 rounded-lg transition-all duration-150 hover:bg-[var(--color-surface)] group"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-xs"
              style={{
                background: user ? ROLE_COLORS[user.role] + '25' : 'var(--color-surface)',
                color: user ? ROLE_COLORS[user.role] : 'var(--color-text-muted)',
                border: `1px solid ${user ? ROLE_COLORS[user.role] + '40' : 'var(--color-border)'}`,
              }}
            >
              {user ? getInitials(user.fullName) : '?'}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div
                className="text-sm font-medium truncate"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {user?.fullName}
              </div>
              <div
                className="text-xs truncate"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {user ? ROLE_LABELS[user.role] : ''}
              </div>
            </div>
            <ChevronDown
              size={14}
              className={`flex-shrink-0 transition-transform duration-150 ${showUserMenu ? 'rotate-180' : ''}`}
              style={{ color: 'var(--color-text-muted)' }}
            />
          </button>

          {showUserMenu && (
            <div
              className="mt-1 rounded-lg overflow-hidden"
              style={{ background: 'var(--color-surface-raised)', border: '1px solid var(--color-border)' }}
            >
              <NavLink
                to="/settings"
                className="flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-[var(--color-surface)]"
                style={{ color: 'var(--color-text-secondary)' }}
                onClick={() => setShowUserMenu(false)}
              >
                <Settings size={14} />
                Account Settings
              </NavLink>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-sm hover:bg-[var(--color-surface)]"
                style={{ color: 'var(--color-risk-high)' }}
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}

// ─── Topbar ───────────────────────────────────────────────────────────────────

function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { user } = useAuthStore()
  const location = useLocation()

  const pageTitle = NAV_ITEMS.find((i) => location.pathname.startsWith(i.to))?.label ?? 'AI-DD'

  return (
    <header className="topbar">
      <button
        onClick={onMenuClick}
        className="lg:hidden mr-3 p-1.5 rounded"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <Menu size={18} />
      </button>

      <div className="flex items-center gap-3">
        <h1
          className="font-display font-semibold"
          style={{ fontSize: '1.25rem', color: 'var(--color-text-primary)' }}
        >
          {pageTitle}
        </h1>
        {user && (
          <span
            className="role-badge hidden sm:inline-flex"
            style={{
              background: ROLE_COLORS[user.role] + '18',
              color: ROLE_COLORS[user.role],
              border: `1px solid ${ROLE_COLORS[user.role]}30`,
              fontSize: '0.62rem',
              padding: '0.2rem 0.5rem',
            }}
          >
            {ROLE_LABELS[user.role]}
          </span>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg transition-colors"
          style={{ color: 'var(--color-text-muted)' }}
          title="Notifications"
        >
          <Bell size={18} />
          <span
            className="absolute top-1 right-1 w-2 h-2 rounded-full"
            style={{ background: 'var(--color-accent)' }}
          />
        </button>

        {/* Disclaimer indicator */}
        <div
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-md"
          style={{ background: 'rgba(212,160,23,0.08)', border: '1px solid rgba(212,160,23,0.2)' }}
        >
          <Shield size={12} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
          <span style={{ fontSize: '0.7rem', color: 'var(--color-accent)', fontWeight: 500 }}>
            HITL Active
          </span>
        </div>
      </div>
    </header>
  )
}

// ─── Footer Disclaimer ────────────────────────────────────────────────────────

function FooterDisclaimer() {
  return (
    <footer className="footer-disclaimer">
      <div className="flex items-center gap-2 w-full min-w-0">
        <AlertTriangle size={13} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
        <p
          className="truncate text-xs"
          style={{ color: 'var(--color-text-muted)', lineHeight: 1.4 }}
        >
          <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>AI Disclaimer:</span>{' '}
          AI-generated results may be inaccurate, incomplete, or misleading. Responsibility for
          audit results and all decisions lies exclusively with the human reviewer. This tool does
          not replace qualified legal, tax, or financial advisory services.
        </p>
      </div>
    </footer>
  )
}

// ─── App Layout ───────────────────────────────────────────────────────────────

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-layout dark">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main-content">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="page-content page-enter">
          <Outlet />
        </main>

        <FooterDisclaimer />
      </div>
    </div>
  )
}
