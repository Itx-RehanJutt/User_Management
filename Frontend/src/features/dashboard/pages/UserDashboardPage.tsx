import { Alert, Card } from 'react-bootstrap'
import { useAuth } from '@/hooks/useAuth'

export function UserDashboardPage() {
  const { user, isAdmin } = useAuth()

  return (
    <div className="d-flex flex-column gap-3">
      <Card className="card-soft">
        <Card.Body>
          <h2 className="h4">Welcome, {user?.fullName}</h2>
          <p className="text-muted mb-0">
            You are signed in as <strong>{user?.role}</strong>. This is your user dashboard.
          </p>
        </Card.Body>
      </Card>

      {isAdmin ? (
        <Alert variant="info" className="mb-0">
          You are an admin. Use the <strong>Users</strong> tab to view and edit all user records.
        </Alert>
      ) : (
        <Alert variant="secondary" className="mb-0">
          Admin-only features are intentionally hidden for normal users.
        </Alert>
      )}
    </div>
  )
}
