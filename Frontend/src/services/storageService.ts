import type { AuthSession } from '@/types/auth'

const storageKeys = {
  session: 'um_session',
} as const

function readJson<T>(key: string, fallback: T): T {
  const rawValue = localStorage.getItem(key)

  if (!rawValue) {
    return fallback
  }

  try {
    return JSON.parse(rawValue) as T
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data))
}

export const storageService = {
  readSession(): AuthSession | null {
    return readJson<AuthSession | null>(storageKeys.session, null)
  },
  writeSession(session: AuthSession) {
    writeJson(storageKeys.session, session)
  },
  clearSession() {
    localStorage.removeItem(storageKeys.session)
  },
}
