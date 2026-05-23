import { Navigate, Outlet } from 'react-router-dom'
import { useAdminAuthStore } from '../store/useAdminAuthStore'

export default function AdminRoute() {
  const { isAdmin } = useAdminAuthStore()
  if (!isAdmin) return <Navigate to="/admin" replace />
  return <Outlet />
}
