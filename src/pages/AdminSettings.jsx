import { useState } from 'react'
import { getAdminDb } from '../lib/supabaseAdmin'
import { useAdminSettingsStore } from '../store/useAdminSettingsStore'
import ToggleSwitch from '../components/ToggleSwitch'
import toast from 'react-hot-toast'

const LLM_PROVIDERS = ['cerebras', 'gemini', 'groq', 'aihubmix', 'naga', '88api', 'gptge', 'mercury', 'openai', 'claude', 'openrouter']
const STT_PROVIDERS = ['deepgram', 'speechmatics', 'soniox', 'groq_whisper', 'local_whisper']
const VISION_PROVIDERS = ['gemini_vision', 'openai_vision', 'claude_vision']

export default function AdminSettings() {
  const { applyToAllUsers, applyToUser, applying, progress } = useAdminSettingsStore()
  const [settings, setSettings] = useState({
    default_llm_provider: 'gemini',
    default_llm_model: 'gemini-flash',
    default_stt_provider: 'deepgram',
    default_vision_provider: 'gemini_vision',
    mic_enabled: true,
    system_audio_enabled: false,
    include_mic_in_context: true,
    include_system_audio_in_context: true,
    theme: 'dark',
    hotkeys: {},
    ai_fallback1: 'none',
    ai_fallback2: 'none',
  })

  const [selectedUserId, setSelectedUserId] = useState('')
  const [users, setUsers] = useState([])

  const loadUsers = async () => {
    try {
      const adminDb = getAdminDb()
      const { data } = await adminDb.from('profiles').select('id,full_name,email')
      setUsers(data || [])
    } catch {}
  }

  const update = (key, value) => setSettings((s) => ({ ...s, [key]: value }))

  const handleApplyAll = async () => {
    if (!confirm('Apply these settings to ALL users?')) return
    await applyToAllUsers(settings)
    toast.success('Applied to all users')
  }

  const handleApplyToUser = async () => {
    if (!selectedUserId) { toast.error('Select a user'); return }
    try {
      await applyToUser(selectedUserId, settings)
      toast.success('Applied to selected user')
    } catch {
      toast.error('Failed')
    }
  }

  const labelClass = "text-[10px] uppercase tracking-wider"
  const inputClass = "w-full bg-raised border border-default rounded-xl px-3 py-2 text-sm text-primary mt-1 focus:outline-none focus:border-accent/50 transition-colors"

  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="text-lg font-bold text-primary">Global Settings</h1>

      <section className="bg-surface border border-default rounded-xl p-4 space-y-3 shadow-soft">
        <h2 className="text-sm font-semibold text-primary">LLM Defaults</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} style={{ color: 'var(--secondary)' }}>Default LLM Provider</label>
            <select value={settings.default_llm_provider} onChange={(e) => update('default_llm_provider', e.target.value)} className={inputClass}>
              {LLM_PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass} style={{ color: 'var(--secondary)' }}>Default LLM Model</label>
            <input value={settings.default_llm_model} onChange={(e) => update('default_llm_model', e.target.value)} className={inputClass} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} style={{ color: 'var(--secondary)' }}>Fallback 1</label>
            <select value={settings.ai_fallback1} onChange={(e) => update('ai_fallback1', e.target.value)} className={inputClass}>
              <option value="none">None</option>
              {LLM_PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass} style={{ color: 'var(--secondary)' }}>Fallback 2</label>
            <select value={settings.ai_fallback2} onChange={(e) => update('ai_fallback2', e.target.value)} className={inputClass}>
              <option value="none">None</option>
              {LLM_PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="bg-surface border border-default rounded-xl p-4 space-y-3 shadow-soft">
        <h2 className="text-sm font-semibold text-primary">STT Defaults</h2>
        <div>
          <label className={labelClass} style={{ color: 'var(--secondary)' }}>Default STT Provider</label>
          <select value={settings.default_stt_provider} onChange={(e) => update('default_stt_provider', e.target.value)} className={inputClass}>
            {STT_PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </section>

      <section className="bg-surface border border-default rounded-xl p-4 space-y-3 shadow-soft">
        <h2 className="text-sm font-semibold text-primary">Vision Defaults</h2>
        <div>
          <label className={labelClass} style={{ color: 'var(--secondary)' }}>Default Vision Provider</label>
          <select value={settings.default_vision_provider} onChange={(e) => update('default_vision_provider', e.target.value)} className={inputClass}>
            {VISION_PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </section>

      <section className="bg-surface border border-default rounded-xl p-4 space-y-3 shadow-soft">
        <h2 className="text-sm font-semibold text-primary">Audio Toggles</h2>
        {['mic_enabled', 'system_audio_enabled', 'include_mic_in_context', 'include_system_audio_in_context'].map((key) => (
          <div key={key} className="flex items-center justify-between">
            <span className="text-xs" style={{ color: 'var(--secondary)' }}>{key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</span>
            <ToggleSwitch checked={settings[key]} onChange={(v) => update(key, v)} />
          </div>
        ))}
      </section>

      <section className="bg-surface border border-default rounded-xl p-4 space-y-3 shadow-soft">
        <h2 className="text-sm font-semibold text-primary">UI Defaults</h2>
        <div>
          <label className={labelClass} style={{ color: 'var(--secondary)' }}>Theme</label>
          <select value={settings.theme} onChange={(e) => update('theme', e.target.value)} className={inputClass}>
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>
        </div>
      </section>

      <div className="flex flex-col gap-3">
        <button onClick={handleApplyAll} disabled={applying}
          className="w-full text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all duration-150 disabled:opacity-50"
          style={{ background: 'var(--accent)' }}
          onMouseEnter={(e) => e.target.style.background = 'var(--accent-hover)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--accent)'}>
          {applying ? `Applying... ${progress.current}/${progress.total}` : 'Apply to All Users'}
        </button>
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className={labelClass} style={{ color: 'var(--secondary)' }}>Apply to Selected User</label>
            <select value={selectedUserId} onChange={(e) => { setSelectedUserId(e.target.value); if (users.length === 0) loadUsers() }} className={inputClass}>
              <option value="">Select a user...</option>
              {users.map((u) => <option key={u.id} value={u.id}>{u.full_name || u.email}</option>)}
            </select>
          </div>
          <button onClick={handleApplyToUser}
            className="text-xs font-medium px-4 py-2 rounded-xl transition-all duration-150"
            style={{ background: 'var(--elevated)', color: 'var(--primary)' }}
            onMouseEnter={(e) => e.target.style.background = 'var(--border)'}
            onMouseLeave={(e) => e.target.style.background = 'var(--elevated)'}>
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
