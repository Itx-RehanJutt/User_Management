import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import { AppNavbar } from '@/components/navigation/AppNavbar'

export function DashboardLayout() {
  return (
    <div className="app-shell">
      <AppNavbar />
      <Container className="py-4">
        <Outlet />
      </Container>
    </div>
  )
}
