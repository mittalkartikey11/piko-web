import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/useAuthStore'
import { useAdminAuthStore } from './store/useAdminAuthStore'
import { useThemeStore } from './store/useThemeStore'

import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import AdminLoginPage from './pages/AdminLoginPage'
import UserContextPage from './pages/UserContextPage'
import UserSettingsPage from './pages/UserSettingsPage'
import UserHistoryPage from './pages/UserHistoryPage'
import AdminDashboard from './pages/AdminDashboard'
import AdminProviders from './pages/AdminProviders'
import AdminSettings from './pages/AdminSettings'
import AdminUsers from './pages/AdminUsers'
import AdminUserDetail from './pages/AdminUserDetail'
import AdminPrompts from './pages/AdminPrompts'

import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import LoadingModal from './components/LoadingModal'


function ConfigError({ message }) {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center p-4">
      <div className="bg-surface border border-default rounded-2xl p-6 max-w-md text-center space-y-3 shadow-soft-lg">
        <div className="w-12 h-12 bg-danger/10 rounded-xl flex items-center justify-center mx-auto">
          <span className="text-danger text-xl">!</span>
        </div>
        <h1 className="text-lg font-bold text-primary">Configuration Error</h1>
        <p className="text-sm text-muted">{message}</p>
        <p className="text-xs text-muted">Set the correct values in your <code className="text-accent">.env</code> file.</p>
      </div>
    </div>
  )
}

export default function App() {
  const { user, loading, configError, initializeAuth } = useAuthStore()
  const { isAdmin } = useAdminAuthStore()
  const { initTheme } = useThemeStore()

  useEffect(() => { initTheme(); initializeAuth() }, [])

  if (configError) return <ConfigError message={configError} />

  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--elevated)',
            color: 'var(--primary)',
            border: '1px solid var(--border)',
            fontSize: 12,
            borderRadius: 12,
            boxShadow: 'var(--shadow-lg)',
          },
        }}
      />
      {loading ? (
        <LoadingModal message="Initializing..." />
      ) : (
        <Routes>
          {/* Landing page — shows when NOT logged in */}
          <Route path="/" element={user ? <Navigate to="/context" /> : <LandingPage />} />
          <Route path="/login" element={user ? <Navigate to="/context" /> : <LoginPage />} />
          <Route path="/signup" element={user ? <Navigate to="/context" /> : <SignupPage />} />
          <Route path="/admin" element={isAdmin ? <Navigate to="/admin/dashboard" /> : <AdminLoginPage />} />

          {/* Protected user routes — redirect to / if not logged in */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/context" element={<UserContextPage />} />
              <Route path="/settings" element={<UserSettingsPage />} />
              <Route path="/history" element={<UserHistoryPage />} />
            </Route>
          </Route>

          <Route element={<AdminRoute />}>
            <Route element={<Layout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/providers" element={<AdminProviders />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/admin/users/:id" element={<AdminUserDetail />} />
              <Route path="/admin/prompts" element={<AdminPrompts />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </BrowserRouter>
  )
}
