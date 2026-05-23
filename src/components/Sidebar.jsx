import { useNavigate, useLocation } from 'react-router-dom'
import {
  FileText, Settings, Activity, BarChart3, Server, Sliders, Users,
  LogOut, Sun, Moon, BookOpen,
} from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { useAdminAuthStore } from '../store/useAdminAuthStore'
import { useThemeStore } from '../store/useThemeStore'
import toast from 'react-hot-toast'

const userLinks = [
  { path: '/context', icon: FileText, label: 'My Context' },
  { path: '/settings', icon: Settings, label: 'My Settings' },
  { path: '/history', icon: Activity, label: 'Session History' },
]

const adminLinks = [
  { path: '/admin/dashboard', icon: BarChart3, label: 'Dashboard' },
  { path: '/admin/providers', icon: Server, label: 'Providers' },
  { path: '/admin/settings', icon: Sliders, label: 'Global Settings' },
  { path: '/admin/users', icon: Users, label: 'All Users' },
  { path: '/admin/prompts', icon: BookOpen, label: 'Prompt Templates' },
]

export default function Sidebar({ isAdmin }) {
  const navigate = useNavigate()
  const location = useLocation()
  const logout = useAuthStore((s) => s.logout)
  const adminReset = useAdminAuthStore((s) => s.resetAll)
  const { theme, toggleTheme } = useThemeStore()
  const links = isAdmin ? adminLinks : userLinks

  return (
    <div className="w-60 bg-card border-r border-border flex flex-col shrink-0">
      {/* Logo */}
      <div className="px-5 h-16 flex items-center gap-3 border-b border-border">
        <svg width="28" height="28" viewBox="0 0 40 40" fill="none" className="shrink-0">
          <ellipse cx="20" cy="22" rx="7" ry="11" fill="#FF8C42" opacity="0.8" transform="rotate(10,20,22)"/>
          <ellipse cx="20" cy="10" rx="3.5" ry="5" fill="#FF8C42" opacity="0.9"/>
          <circle cx="20" cy="8" r="2" fill="#FF6F3C"/>
          <circle cx="20" cy="8" r="0.8" fill="#fff" opacity="0.5"/>
          <line x1="20" y1="22" x2="20" y2="36" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
        <div>
          <h1 className="text-base font-bold" style={{ color: 'var(--navy)' }}>Piko</h1>
          <p className="text-[10px] leading-tight" style={{ color: 'var(--secondary)' }}>{isAdmin ? 'Admin Panel' : 'User Portal'}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-semibold uppercase tracking-wider px-3 pb-2" style={{ color: 'var(--muted)' }}>
          {isAdmin ? 'Management' : 'Navigation'}
        </p>
        {links.map(({ path, icon: Icon, label }) => {
          const active = isAdmin
            ? location.pathname.startsWith(path)
            : location.pathname === path
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={{
                background: active ? 'var(--gradient-orange)' : 'transparent',
                color: active ? '#FFFFFF' : 'var(--secondary)',
                boxShadow: active ? '0 2px 8px rgba(255,140,66,0.25)' : 'none',
              }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = 'var(--elevated)' }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = 'transparent' }}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-3 border-t border-border space-y-0.5">
        <p className="text-[10px] font-semibold uppercase tracking-wider px-3 pb-1" style={{ color: 'var(--muted)' }}>Preferences</p>
        <button onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-elevated"
          style={{ color: 'var(--secondary)' }}>
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button
          onClick={async () => {
            await logout()
            adminReset()
            toast.success('Logged out')
            navigate('/')
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 hover:bg-danger/5"
          style={{ color: 'var(--danger)' }}>
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>
    </div>
  )
}
