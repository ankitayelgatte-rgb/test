import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, UserRole, LoginCredentials, RegisterPayload } from '@/types'

interface AuthStore {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => void
  confirmDisclaimer: () => Promise<void>
  updateUser: (user: Partial<User>) => void
}

// ── Mock auth helpers (replace with real API calls) ──────────────────────────

const MOCK_USERS: Record<string, User & { password: string }> = {
  'admin@aidd.com': {
    id: 'usr_001',
    email: 'admin@aidd.com',
    password: 'admin123',
    fullName: 'Alexandra Meier',
    role: 'admin',
    firmName: 'AI-DD Advisory GmbH',
    disclaimerConfirmed: false,
    createdAt: new Date().toISOString(),
  },
  'lead@aidd.com': {
    id: 'usr_002',
    email: 'lead@aidd.com',
    password: 'lead123',
    fullName: 'Thomas Bergmann',
    role: 'lead_advisor',
    firmName: 'Bergmann & Partner',
    disclaimerConfirmed: false,
    createdAt: new Date().toISOString(),
  },
  'team@aidd.com': {
    id: 'usr_003',
    email: 'team@aidd.com',
    password: 'team123',
    fullName: 'Sophie Richter',
    role: 'team_advisor',
    firmName: 'Bergmann & Partner',
    disclaimerConfirmed: false,
    createdAt: new Date().toISOString(),
  },
  'seller@aidd.com': {
    id: 'usr_004',
    email: 'seller@aidd.com',
    password: 'seller123',
    fullName: 'Klaus Wagner',
    role: 'seller',
    disclaimerConfirmed: false,
    createdAt: new Date().toISOString(),
  },
  'buyer@aidd.com': {
    id: 'usr_005',
    email: 'buyer@aidd.com',
    password: 'buyer123',
    fullName: 'Julia Hartmann',
    role: 'buyer',
    firmName: 'Hartmann Capital',
    disclaimerConfirmed: false,
    createdAt: new Date().toISOString(),
  },
}

// ── Store ─────────────────────────────────────────────────────────────────────

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      isAuthenticated: false,

      login: async (credentials) => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise((r) => setTimeout(r, 800))

          const mockUser = MOCK_USERS[credentials.email]
          if (!mockUser || mockUser.password !== credentials.password) {
            throw new Error('Invalid email or password')
          }

          // TODO: Replace with real API call:
          // const response = await fetch('/api/auth/login', {
          //   method: 'POST',
          //   headers: { 'Content-Type': 'application/json' },
          //   body: JSON.stringify(credentials),
          // })
          // const { user, token } = await response.json()

          const { password: _, ...user } = mockUser
          const token = `mock_jwt_${user.id}_${Date.now()}`

          set({ user, token, isAuthenticated: true, isLoading: false })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      register: async (payload) => {
        set({ isLoading: true })
        try {
          await new Promise((r) => setTimeout(r, 1000))

          // TODO: Replace with real API call:
          // const response = await fetch('/api/auth/register', { ... })

          const user: User = {
            id: `usr_${Date.now()}`,
            email: payload.email,
            fullName: payload.fullName,
            role: payload.role,
            firmName: payload.firmName,
            disclaimerConfirmed: false,
            createdAt: new Date().toISOString(),
          }
          const token = `mock_jwt_${user.id}_${Date.now()}`

          set({ user, token, isAuthenticated: true, isLoading: false })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false })
      },

      confirmDisclaimer: async () => {
        const { user, token } = get()
        if (!user) return

        // TODO: Replace with real API call:
        // await fetch('/api/auth/confirm-disclaimer', {
        //   method: 'POST',
        //   headers: { Authorization: `Bearer ${token}` },
        // })

        await new Promise((r) => setTimeout(r, 400))
        set({ user: { ...user, disclaimerConfirmed: true } })
      },

      updateUser: (updates) => {
        const { user } = get()
        if (user) {
          set({ user: { ...user, ...updates } })
        }
      },
    }),
    {
      name: 'aidd-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

// ── Role helpers ──────────────────────────────────────────────────────────────

export const ROLE_LABELS: Record<UserRole, string> = {
  admin:        'Administrator',
  lead_advisor: 'Lead Advisor',
  team_advisor: 'Team Advisor',
  seller:       'Seller',
  buyer:        'Buyer / Investor',
}

export const ROLE_COLORS: Record<UserRole, string> = {
  admin:        '#7c3aed',
  lead_advisor: '#d4a017',
  team_advisor: '#0ea5e9',
  seller:       '#10b981',
  buyer:        '#f59e0b',
}

export function canApproveAI(role: UserRole): boolean {
  return ['admin', 'lead_advisor'].includes(role)
}

export function canViewReports(role: UserRole): boolean {
  return ['admin', 'lead_advisor', 'team_advisor', 'buyer'].includes(role)
}

export function canUploadDocuments(role: UserRole): boolean {
  return ['admin', 'lead_advisor', 'team_advisor', 'seller'].includes(role)
}

export function canManageProjects(role: UserRole): boolean {
  return ['admin', 'lead_advisor'].includes(role)
}
