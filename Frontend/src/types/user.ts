export type UserRole = 'Admin' | 'User'

export interface User {
  id: string
  fullName: string
  email: string
  role: UserRole
  isActive: boolean
  createdAt: string
}

export interface UpdateUserPayload {
  fullName: string
  role: UserRole
  isActive: boolean
}
