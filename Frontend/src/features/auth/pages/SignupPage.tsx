import { useState, type FormEvent } from 'react'
import { Alert } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { routePaths } from '@/app/router/routePaths'
import { FormError } from '@/components/common/FormError'
import { useAuth } from '@/hooks/useAuth'
import { validateEmail, validateName, validatePassword } from '@/utils/validation'

interface SignupFormState {
  fullName: string
  email: string
  password: string
  confirmPassword: string
}

export function SignupPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [formState, setFormState] = useState<SignupFormState>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState<Partial<SignupFormState>>({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: Partial<SignupFormState> = {
      fullName: validateName(formState.fullName) ?? undefined,
      email: validateEmail(formState.email) ?? undefined,
      password: validatePassword(formState.password) ?? undefined,
      confirmPassword:
        formState.confirmPassword === formState.password
          ? undefined
          : 'Passwords do not match.',
    }

    const hasErrors = Object.values(nextErrors).some(Boolean)
    if (hasErrors) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setSubmitError('')
    setIsSubmitting(true)

    try {
      await register({
        fullName: formState.fullName,
        email: formState.email,
        password: formState.password,
      })

      navigate(routePaths.dashboard, { replace: true })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Sign up failed.'
      setSubmitError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <div className="text-center mb-4">
        <h1 className="h3 fw-bold mb-2">Create Account</h1>
        <p className="text-muted mb-0">Register as a normal user.</p>
      </div>

      {submitError ? <Alert variant="danger">{submitError}</Alert> : null}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="fullName" className="form-label">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
            value={formState.fullName}
            onChange={(event) =>
              setFormState((state) => ({ ...state, fullName: event.target.value }))
            }
            placeholder="Your full name"
          />
          <FormError message={errors.fullName} />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            value={formState.email}
            onChange={(event) => setFormState((state) => ({ ...state, email: event.target.value }))}
            placeholder="name@company.com"
          />
          <FormError message={errors.email} />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
            value={formState.password}
            onChange={(event) =>
              setFormState((state) => ({ ...state, password: event.target.value }))
            }
            placeholder="Minimum 8 chars"
          />
          <FormError message={errors.password} />
        </div>

        <div className="mb-4">
          <label htmlFor="confirmPassword" className="form-label">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
            value={formState.confirmPassword}
            onChange={(event) =>
              setFormState((state) => ({ ...state, confirmPassword: event.target.value }))
            }
            placeholder="Re-enter password"
          />
          <FormError message={errors.confirmPassword} />
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Create Account'}
        </button>
      </form>

      <div className="text-center mt-4">
        <span className="text-muted">Already have an account? </span>
        <Link to={routePaths.login}>Sign in</Link>
      </div>
    </>
  )
}
