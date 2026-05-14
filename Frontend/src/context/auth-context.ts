import { createContext } from 'react'
import type { LoginPayload, RegisterPayload } from '@/types/auth'
import type { User } from '@/types/user'

export interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  isAdmin: boolean
  isReady: boolean
  login: (payload: LoginPayload) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  logout: () => void
  syncCurrentUser: (user: User) => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
