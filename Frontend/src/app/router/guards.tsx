import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { routePaths } from '@/app/router/routePaths'
import { useAuth } from '@/hooks/useAuth'

function getDefaultRoute(isAdmin: boolean): string {
  return isAdmin ? routePaths.adminUsers : routePaths.dashboard
}

export function PublicOnlyRoute() {
  const { isAuthenticated, isAdmin, isReady } = useAuth()

  if (!isReady) {
    return null
  }

  if (isAuthenticated) {
    return <Navigate to={getDefaultRoute(isAdmin)} replace />
  }

  return <Outlet />
}

export function ProtectedRoute() {
  const { isAuthenticated, isReady } = useAuth()
  const location = useLocation()

  if (!isReady) {
    return null
  }

  if (!isAuthenticated) {
    return <Navigate to={routePaths.login} replace state={{ from: location }} />
  }

  return <Outlet />
}

export function AdminRoute() {
  const { isAdmin, isReady } = useAuth()

  if (!isReady) {
    return null
  }

  if (!isAdmin) {
    return <Navigate to={routePaths.dashboard} replace />
  }

  return <Outlet />
}
