import { useEffect, useMemo, useState } from 'react'
import { Alert, Card, Table } from 'react-bootstrap'
import { EditUserModal } from '@/features/admin/components/EditUserModal'
import { useAuth } from '@/hooks/useAuth'
import { userService } from '@/services/userService'
import type { UpdateUserPayload, User } from '@/types/user'

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString()
}

export function AdminUsersPage() {
  const { user: currentUser, syncCurrentUser, logout } = useAuth()
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [pageMessage, setPageMessage] = useState('')
  const [pageError, setPageError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null)

  async function loadUsers() {
    const nextUsers = await userService.getUsers()
    setUsers(nextUsers)
  }

  useEffect(() => {
    let isCancelled = false

    async function startLoading() {
      try {
        const nextUsers = await userService.getUsers()
        if (!isCancelled) {
          setUsers(nextUsers)
          setPageError('')
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Failed to load users from server.'
        if (!isCancelled) {
          setPageError(message)
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    void startLoading()

    return () => {
      isCancelled = true
    }
  }, [])

  const sortedUsers = useMemo(() => {
    return [...users].sort((firstUser, secondUser) => {
      if (firstUser.role !== secondUser.role) {
        return firstUser.role === 'Admin' ? -1 : 1
      }

      return firstUser.fullName.localeCompare(secondUser.fullName)
    })
  }, [users])

  function openEditModal(user: User) {
    setSelectedUser(user)
    setIsModalOpen(true)
    setPageMessage('')
  }

  function closeEditModal() {
    setIsModalOpen(false)
    setSelectedUser(null)
  }

  async function handleSave(userId: string, payload: UpdateUserPayload): Promise<void> {
    let updatedUser: User

    try {
      updatedUser = await userService.updateUser(userId, payload)
      await loadUsers()
      setPageError('')
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to update user from server.'
      setPageError(message)
      throw error
    }

    if (currentUser?.id === userId) {
      syncCurrentUser(updatedUser)
    }

    setPageMessage('User record updated successfully.')
  }

  async function handleDelete(user: User): Promise<void> {
    if (user.role === 'Admin') {
      setPageError('Admin users cannot be deleted.')
      return
    }

    const isConfirmed = window.confirm(`Delete user "${user.fullName}"? This action cannot be undone.`)

    if (!isConfirmed) {
      return
    }

    setDeletingUserId(user.id)
    setPageMessage('')

    try {
      await userService.deleteUser(user.id)
      await loadUsers()
      setPageError('')

      if (currentUser?.id === user.id) {
        logout()
        return
      }

      setPageMessage('User deleted successfully.')
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to delete user from server.'
      setPageError(message)
    } finally {
      setDeletingUserId(null)
    }
  }

  return (
    <>
      <Card className="card-soft mb-3">
        <Card.Body>
          <h2 className="h4 mb-1">Admin Dashboard</h2>
          <p className="text-muted mb-0">View and edit all user accounts.</p>
        </Card.Body>
      </Card>

      {pageMessage ? (
        <Alert variant="success" onClose={() => setPageMessage('')} dismissible>
          {pageMessage}
        </Alert>
      ) : null}

      {pageError ? <Alert variant="danger">{pageError}</Alert> : null}

      {isLoading ? <Alert variant="info">Loading users...</Alert> : null}

      <Card className="card-soft">
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th className="ps-3">Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Created</th>
                <th className="text-end pe-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map((user) => (
                <tr key={user.id}>
                  <td className="ps-3 fw-medium">{user.fullName}</td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={`badge ${user.role === 'Admin' ? 'bg-primary' : 'bg-secondary'}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${user.isActive ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td className="text-end pe-3">
                    <div className="d-inline-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => openEditModal(user)}
                      disabled={deletingUserId === user.id}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => void handleDelete(user)}
                      disabled={deletingUserId === user.id || user.role === 'Admin'}
                      title={user.role === 'Admin' ? 'Admin users cannot be deleted.' : undefined}
                    >
                      {deletingUserId === user.id ? 'Deleting...' : 'Delete'}
                    </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {selectedUser ? (
        <EditUserModal
          key={selectedUser.id}
          show={isModalOpen}
          user={selectedUser}
          onClose={closeEditModal}
          onSave={handleSave}
        />
      ) : null}
    </>
  )
}
