import { Navigate, Outlet } from 'react-router-dom'
import { isAdminAuthenticated } from '../lib/auth'

export function ProtectedAdminRoute() {
  return isAdminAuthenticated() ? <Outlet /> : <Navigate to="/admin/login" replace />
}
