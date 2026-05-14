import { apiClient } from '@/services/apiClient'
import { storageService } from '@/services/storageService'
import type { AuthSession, LoginPayload, RegisterPayload } from '@/types/auth'
import type { User } from '@/types/user'

export const authService = {
  initialize() {
    return
  },

  async login(payload: LoginPayload): Promise<AuthSession> {
    const session = await apiClient.post<AuthSession>('/auth/login', payload)
    storageService.writeSession(session)

    return session
  },

  async register(payload: RegisterPayload): Promise<AuthSession> {
    const session = await apiClient.post<AuthSession>('/auth/signup', payload)
    storageService.writeSession(session)

    return session
  },

  getSession(): AuthSession | null {
    return storageService.readSession()
  },

  updateStoredUser(user: User) {
    const session = storageService.readSession()

    if (!session) {
      return
    }

    storageService.writeSession({
      ...session,
      user,
    })
  },

  async logout() {
    storageService.clearSession()
  },
}
