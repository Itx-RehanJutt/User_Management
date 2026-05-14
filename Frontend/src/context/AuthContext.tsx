import { useEffect, useState, type PropsWithChildren } from 'react'
import { authService } from '@/services/authService'
import type { AuthSession, LoginPayload, RegisterPayload } from '@/types/auth'
import type { User } from '@/types/user'
import { AuthContext, type AuthContextValue } from '@/context/auth-context'

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(() => {
    authService.initialize()
    return authService.getSession()
  })
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    setIsReady(true)
  }, [])

  async function login(payload: LoginPayload): Promise<void> {
    const nextSession = await authService.login(payload)
    setSession(nextSession)
  }

  async function register(payload: RegisterPayload): Promise<void> {
    const nextSession = await authService.register(payload)
    setSession(nextSession)
  }

  function logout() {
    void authService.logout()
    setSession(null)
  }

  function syncCurrentUser(user: User) {
    setSession((previousSession) => {
      if (!previousSession) {
        return previousSession
      }

      const nextSession: AuthSession = {
        ...previousSession,
        user,
      }

      authService.updateStoredUser(user)
      return nextSession
    })
  }

  const value: AuthContextValue = {
    user: session?.user ?? null,
    isAuthenticated: Boolean(session?.user),
    isAdmin: session?.user?.role === 'Admin',
    isReady,
    login,
    register,
    logout,
    syncCurrentUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
