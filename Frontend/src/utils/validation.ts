export function validateEmail(email: string): string | null {
  const trimmed = email.trim()

  if (!trimmed) {
    return 'Email is required.'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(trimmed)) {
    return 'Enter a valid email address.'
  }

  return null
}

export function validateName(fullName: string): string | null {
  const trimmed = fullName.trim()

  if (!trimmed) {
    return 'Full name is required.'
  }

  if (trimmed.length < 3) {
    return 'Full name must be at least 3 characters.'
  }

  return null
}

export function validatePassword(password: string): string | null {
  if (!password) {
    return 'Password is required.'
  }

  if (password.length < 8) {
    return 'Password must be at least 8 characters.'
  }

  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasDigit = /\d/.test(password)

  if (!hasUppercase || !hasLowercase || !hasDigit) {
    return 'Use at least 1 uppercase letter, 1 lowercase letter, and 1 number.'
  }

  return null
}
