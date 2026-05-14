import { Container, Nav, Navbar } from 'react-bootstrap'
import { LinkContainer } from '@/components/navigation/LinkContainer'
import { routePaths } from '@/app/router/routePaths'
import { useAuth } from '@/hooks/useAuth'

export function AppNavbar() {
  const { user, isAdmin, logout } = useAuth()

  return (
    <Navbar bg="white" expand="lg" className="border-bottom shadow-sm">
      <Container>
        <Navbar.Brand className="fw-semibold">SMC User Management</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <LinkContainer to={routePaths.dashboard} label="Dashboard" />
            {isAdmin ? <LinkContainer to={routePaths.adminUsers} label="Users" /> : null}
          </Nav>
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted small">
              {user?.fullName} ({user?.role})
            </span>
            <button type="button" className="btn btn-outline-danger btn-sm" onClick={logout}>
              Logout
            </button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
