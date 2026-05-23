import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminAuthStore } from '../store/useAdminAuthStore'
import { useThemeStore } from '../store/useThemeStore'
import { Shield, Sun, Moon } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminLoginPage() {
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const login = useAdminAuthStore((s) => s.login)
  const { theme, toggleTheme } = useThemeStore()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (login(password)) {
      navigate('/admin/dashboard')
    } else {
      toast.error('Invalid admin password')
    }
  }

  return (
    <div className="min-h-screen bg-base bg-grid flex items-center justify-center p-4 relative">
      <button onClick={toggleTheme} className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-card border border-border flex items-center justify-center hover:shadow-soft transition-all"
        style={{ color: 'var(--secondary)' }}>
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <svg width="48" height="48" viewBox="0 0 40 40" fill="none" className="mx-auto mb-3">
            <ellipse cx="20" cy="22" rx="7" ry="11" fill="#1E293B" opacity="0.8" transform="rotate(10,20,22)"/>
            <ellipse cx="20" cy="10" rx="3.5" ry="5" fill="#1E293B" opacity="0.9"/>
            <circle cx="20" cy="8" r="2" fill="#334155"/>
            <circle cx="20" cy="8" r="0.8" fill="#fff" opacity="0.5"/>
            <line x1="20" y1="22" x2="20" y2="36" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <h1 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>Admin Access</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--secondary)' }}>Enter the admin password to continue</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 shadow-soft-lg">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-[10px] uppercase tracking-wider font-medium" style={{ color: 'var(--secondary)' }}>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-raised border border-border rounded-xl px-3 py-2.5 text-sm mt-1 focus:outline-none transition-colors"
                style={{ color: 'var(--primary)' }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--accent)' }}
                onBlur={(e) => { e.target.style.borderColor = '' }}
                autoFocus />
            </div>
            <button type="submit"
              className="w-full font-medium px-4 py-2.5 rounded-xl text-white transition-all duration-200"
              style={{ background: 'var(--gradient-navy)', boxShadow: '0 2px 8px rgba(30,41,59,0.25)' }}>
              Enter
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
