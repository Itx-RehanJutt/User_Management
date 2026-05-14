import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthLayout } from '@/layouts/AuthLayout'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { SignupPage } from '@/features/auth/pages/SignupPage'
import { UserDashboardPage } from '@/features/dashboard/pages/UserDashboardPage'
import { AdminUsersPage } from '@/features/admin/pages/AdminUsersPage'
import { AdminRoute, ProtectedRoute, PublicOnlyRoute } from '@/app/router/guards'
import { routePaths } from '@/app/router/routePaths'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routePaths.home} element={<Navigate to={routePaths.dashboard} replace />} />

        <Route element={<PublicOnlyRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={routePaths.login} element={<LoginPage />} />
            <Route path={routePaths.signup} element={<SignupPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path={routePaths.dashboard} element={<UserDashboardPage />} />
            <Route element={<AdminRoute />}>
              <Route path={routePaths.adminUsers} element={<AdminUsersPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to={routePaths.home} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
