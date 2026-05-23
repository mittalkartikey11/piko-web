import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../store/useAuthStore'
import { useThemeStore } from '../store/useThemeStore'
import { UserPlus, Sun, Moon } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const signup = useAuthStore((s) => s.signup)
  const { theme, toggleTheme } = useThemeStore()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await signup(email, password, fullName)
      toast.success('Account created! Check your email for confirmation.')
      navigate('/login')
    } catch (err) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-base bg-grid flex items-center justify-center p-4 relative">
      <button onClick={toggleTheme} className="absolute top-5 right-5 w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center hover:shadow-md transition-all" style={{ color: 'var(--secondary)' }}>
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <svg width="48" height="48" viewBox="0 0 40 40" fill="none" className="mx-auto mb-4">
            <ellipse cx="20" cy="22" rx="7" ry="11" fill="#FF8C42" opacity="0.8" transform="rotate(10,20,22)"/>
            <ellipse cx="20" cy="10" rx="3.5" ry="5" fill="#FF8C42" opacity="0.9"/>
            <circle cx="20" cy="8" r="2" fill="#FF6F3C"/>
            <circle cx="20" cy="8" r="0.8" fill="#fff" opacity="0.5"/>
            <line x1="20" y1="22" x2="20" y2="36" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round"/>
          </svg>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>Create Account</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--secondary)' }}>Join Piko today</p>
        </div>
        <div className="card p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-medium" style={{ color: 'var(--secondary)' }}>Full Name</label>
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)}
                className="w-full mt-1.5 bg-elevated border border-border rounded-lg px-3 py-2.5 text-sm transition-colors"
                style={{ color: 'var(--primary)' }}
                onFocus={(e) => e.target.style.borderColor = '#FF8C42'}
                onBlur={(e) => e.target.style.borderColor = ''} required />
            </div>
            <div>
              <label className="text-xs font-medium" style={{ color: 'var(--secondary)' }}>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1.5 bg-elevated border border-border rounded-lg px-3 py-2.5 text-sm transition-colors"
                style={{ color: 'var(--primary)' }}
                onFocus={(e) => e.target.style.borderColor = '#FF8C42'}
                onBlur={(e) => e.target.style.borderColor = ''} required />
            </div>
            <div>
              <label className="text-xs font-medium" style={{ color: 'var(--secondary)' }}>Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1.5 bg-elevated border border-border rounded-lg px-3 py-2.5 text-sm transition-colors"
                style={{ color: 'var(--primary)' }}
                onFocus={(e) => e.target.style.borderColor = '#FF8C42'}
                onBlur={(e) => e.target.style.borderColor = ''} required />
            </div>
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 font-semibold px-4 py-2.5 rounded-lg text-white transition-all duration-150 disabled:opacity-50"
              style={{ background: 'var(--gradient-orange)' }}
              onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 12px rgba(255,140,66,0.3)'}
              onMouseLeave={(e) => e.target.style.boxShadow = 'none'}>
              <UserPlus className="w-4 h-4" /> {loading ? 'Creating...' : 'Create Account'}
            </button>
          </form>
          <p className="text-center text-sm mt-5" style={{ color: 'var(--secondary)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold hover:underline" style={{ color: '#3B82F6' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
