import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { useUserSettingsStore } from '../store/useUserSettingsStore'
import { useThemeStore } from '../store/useThemeStore'
import { getSupabase } from '../lib/supabaseUser'
import { Save, Sun, Moon, User, Palette, Cpu } from 'lucide-react'
import toast from 'react-hot-toast'

export default function UserSettingsPage() {
  const user = useAuthStore((s) => s.user)
  const { settings, loading, fetchSettings, updateSettings } = useUserSettingsStore()
  const { theme, toggleTheme } = useThemeStore()
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    if (user) {
      fetchSettings(user.id)
      getSupabase().from('profiles').select('*').eq('id', user.id).maybeSingle()
        .then(({ data }) => setProfile(data)).catch(() => {})
    }
  }, [user])

  const handleSave = async () => {
    try { await updateSettings(user.id, { theme, hotkeys: {} }); toast.success('Settings saved') }
    catch { toast.error('Failed to save') }
  }

  if (loading) return <p className="text-sm" style={{ color: 'var(--secondary)' }}>Loading...</p>

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>My Settings</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--secondary)' }}>Manage your account and preferences</p>
        </div>
        <button onClick={handleSave}
          className="flex items-center gap-1.5 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-all duration-150"
          style={{ background: 'var(--gradient-orange)' }}
          onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 12px rgba(255,140,66,0.3)'}
          onMouseLeave={(e) => e.target.style.boxShadow = 'none'}>
          <Save className="w-4 h-4" /> Save
        </button>
      </div>

      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-border">
          <User className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <h2 className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>Account</h2>
        </div>
        {profile ? (
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              { label: 'Name', value: profile.full_name },
              { label: 'Email', value: profile.email },
              { label: 'Plan', value: profile.plan || 'Free' },
              { label: 'User ID', value: user?.id?.slice(0, 8) + '...' },
            ].map((f) => (
              <div key={f.label}>
                <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>{f.label}</p>
                <p className="mt-0.5" style={{ color: 'var(--primary)' }}>{f.value || '—'}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm" style={{ color: 'var(--secondary)' }}>Email: {user?.email}</p>
        )}
      </div>

      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-border">
          <Palette className="w-5 h-5" style={{ color: 'var(--accent)' }} />
          <h2 className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>Appearance</h2>
        </div>
        <button onClick={toggleTheme}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 hover:bg-elevated"
          style={{ color: 'var(--secondary)' }}>
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
        </button>
      </div>

      {settings && (
        <div className="card p-5 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <Cpu className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            <h2 className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>Provider Defaults</h2>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              { label: 'LLM', value: `${settings.default_llm_provider || '—'} / ${settings.default_llm_model || '—'}` },
              { label: 'STT', value: settings.default_stt_provider || '—' },
              { label: 'Vision', value: settings.default_vision_provider || '—' },
              { label: 'Fallback 1', value: settings.ai_fallback1 || '—' },
              { label: 'Fallback 2', value: settings.ai_fallback2 || '—' },
            ].map((f) => (
              <div key={f.label}>
                <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>{f.label}</p>
                <p className="mt-0.5" style={{ color: 'var(--primary)' }}>{f.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
