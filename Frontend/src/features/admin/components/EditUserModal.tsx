import { useState, type FormEvent } from 'react'
import { Modal } from 'react-bootstrap'
import { FormError } from '@/components/common/FormError'
import type { UpdateUserPayload, User } from '@/types/user'
import { validateName } from '@/utils/validation'

interface EditUserModalProps {
  user: User | null
  show: boolean
  onClose: () => void
  onSave: (userId: string, payload: UpdateUserPayload) => Promise<void>
}

interface EditFormState {
  fullName: string
  role: 'Admin' | 'User'
  isActive: boolean
}

function getInitialFormState(user: User | null): EditFormState {
  if (!user) {
    return {
      fullName: '',
      role: 'User',
      isActive: true,
    }
  }

  return {
    fullName: user.fullName,
    role: user.role,
    isActive: user.isActive,
  }
}

export function EditUserModal({ user, show, onClose, onSave }: EditUserModalProps) {
  const [formState, setFormState] = useState<EditFormState>(() => getInitialFormState(user))
  const [nameError, setNameError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!user) {
      return
    }

    const isAdminUser = user.role === 'Admin'

    const validatedName = validateName(formState.fullName)
    if (validatedName) {
      setNameError(validatedName)
      return
    }

    setNameError('')
    setSubmitError('')
    setIsSaving(true)

    try {
      await onSave(user.id, {
        fullName: formState.fullName,
        role: isAdminUser ? 'Admin' : formState.role,
        isActive: formState.isActive,
      })
      onClose()
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update user.'
      setSubmitError(message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Modal show={show} onHide={onClose} centered>
      <form onSubmit={handleSubmit} noValidate>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {submitError ? <div className="alert alert-danger py-2">{submitError}</div> : null}

          {user?.role === 'Admin' ? (
            <div className="alert alert-info py-2">
              Admin role is locked and cannot be changed.
            </div>
          ) : null}

          <div className="mb-3">
            <label htmlFor="editFullName" className="form-label">
              Full Name
            </label>
            <input
              id="editFullName"
              type="text"
              className={`form-control ${nameError ? 'is-invalid' : ''}`}
              value={formState.fullName}
              onChange={(event) =>
                setFormState((state) => ({ ...state, fullName: event.target.value }))
              }
            />
            <FormError message={nameError} />
          </div>

          <div className="mb-3">
            <label htmlFor="editRole" className="form-label">
              Role
            </label>
            <select
              id="editRole"
              className="form-select"
              value={formState.role}
              disabled={user?.role === 'Admin'}
              onChange={(event) =>
                setFormState((state) => ({
                  ...state,
                  role: event.target.value as EditFormState['role'],
                }))
              }
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <div className="form-check">
            <input
              id="editIsActive"
              type="checkbox"
              className="form-check-input"
              checked={formState.isActive}
              onChange={(event) =>
                setFormState((state) => ({ ...state, isActive: event.target.checked }))
              }
            />
            <label htmlFor="editIsActive" className="form-check-label">
              Account is active
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}
