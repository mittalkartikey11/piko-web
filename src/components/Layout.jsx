import { Outlet, useLocation } from 'react-router-dom'
import { useAdminAuthStore } from '../store/useAdminAuthStore'
import Sidebar from './Sidebar'

export default function Layout() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')
  const { isAdmin } = useAdminAuthStore()

  return (
    <div className="flex h-screen bg-base">
      <Sidebar isAdmin={isAdminRoute && isAdmin} />
      <main className="flex-1 overflow-y-auto bg-grid">
        <div className="p-6 lg:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
