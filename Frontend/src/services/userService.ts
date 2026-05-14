import { apiClient } from '@/services/apiClient'
import { storageService } from '@/services/storageService'
import type { UpdateUserPayload, User } from '@/types/user'

export const userService = {
  async getUsers(): Promise<User[]> {
    const session = storageService.readSession()

    if (!session?.token) {
      throw new Error('Not authenticated.')
    }

    return apiClient.get<User[]>('/users', { token: session.token })
  },

  async updateUser(userId: string, payload: UpdateUserPayload): Promise<User> {
    const session = storageService.readSession()

    if (!session?.token) {
      throw new Error('Not authenticated.')
    }

    return apiClient.put<User>(`/users/${userId}`, payload, { token: session.token })
  },

  async deleteUser(userId: string): Promise<void> {
    const session = storageService.readSession()

    if (!session?.token) {
      throw new Error('Not authenticated.')
    }

    await apiClient.delete<void>(`/users/${userId}`, { token: session.token })
  },
}
