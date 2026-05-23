import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getAdminDb } from '../lib/supabaseAdmin'
import ToggleSwitch from '../components/ToggleSwitch'
import ApiKeyInput from '../components/ApiKeyInput'
import toast from 'react-hot-toast'

const TABS = ['Profile', 'Settings', 'Provider Configs', 'Context', 'Sessions', 'Activity']

export default function AdminUserDetail() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('Profile')
  const [profile, setProfile] = useState(null)
  const [settings, setSettings] = useState(null)
  const [providerConfigs, setProviderConfigs] = useState([])
  const [context, setContext] = useState(null)
  const [sessions, setSessions] = useState([])
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => { loadAll() }, [id])

  const loadAll = async () => {
    try {
      setLoading(true)
      const adminDb = getAdminDb()
      const [p, s, pc, ctx, sess] = await Promise.all([
        adminDb.from('profiles').select('*').eq('id', id).maybeSingle(),
        adminDb.from('user_settings').select('*').eq('user_id', id).maybeSingle(),
        adminDb.from('provider_configs').select('*').eq('user_id', id),
        adminDb.from('user_contexts').select('*').eq('user_id', id).maybeSingle(),
        adminDb.from('sessions').select('*').eq('user_id', id).order('started_at', { ascending: false }),
      ])
      setProfile(p.data)
      setSettings(s.data)
      setProviderConfigs(pc.data || [])
      setContext(ctx.data)
      setSessions(sess.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const loadAnswers = async (sessionId) => {
    try {
      const adminDb = getAdminDb()
      const { data } = await adminDb.from('ai_answers').select('*').eq('session_id', sessionId).order('created_at', { ascending: true })
      setAnswers((s) => ({ ...s, [sessionId]: data || [] }))
    } catch {}
  }

  const saveProfile = async () => {
    try {
      const adminDb = getAdminDb()
      const { error } = await adminDb.from('profiles').upsert(
        { id, ...profile },
        { onConflict: 'id' }
      )
      if (error) throw error
      toast.success('Profile saved')
    } catch { toast.error('Failed') }
  }

  const saveSettings = async () => {
    try {
      const adminDb = getAdminDb()
      await adminDb.from('user_settings').upsert({ user_id: id, ...settings }, { onConflict: 'user_id' })
      toast.success('Settings updated')
    } catch { toast.error('Failed') }
  }

  const saveProviderConfig = async (cfg) => {
    try {
      const adminDb = getAdminDb()
      const payload = {
        user_id: id,
        provider_name: cfg.provider_name,
        config: cfg.config,
        is_enabled: cfg.is_enabled,
      }
      await adminDb.from('provider_configs').upsert(payload, { onConflict: 'user_id,provider_name' })
      toast.success('Provider config saved')
      const { data } = await adminDb.from('provider_configs').select('*').eq('user_id', id)
      setProviderConfigs(data || [])
    } catch { toast.error('Failed') }
  }

  const deleteProviderConfig = async (configId) => {
    try {
      const adminDb = getAdminDb()
      await adminDb.from('provider_configs').delete().eq('id', configId)
      setProviderConfigs((s) => s.filter((c) => c.id !== configId))
      toast.success('Deleted')
    } catch { toast.error('Failed') }
  }

  if (loading) return <p className="text-sm text-secondary">Loading...</p>

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-bold text-primary">{profile?.full_name || 'User Detail'}</h1>

      <div className="flex gap-1 bg-card rounded-xl p-1 w-fit border border-border">
        {TABS.map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors ${activeTab === tab ? 'bg-accent text-primary' : 'text-secondary hover:text-primary'}`}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Profile' && (
        <div className="bg-card border border-border rounded-xl p-4 space-y-3 max-w-md">
          <div>
            <label className="text-[10px] text-secondary uppercase tracking-wider">Full Name</label>
            <input value={profile?.full_name || ''} onChange={(e) => setProfile((s) => ({ ...s, full_name: e.target.value }))}
              className="w-full bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-primary mt-1" />
          </div>
          <div>
            <label className="text-[10px] text-secondary uppercase tracking-wider">Email</label>
            <input value={profile?.email || ''} onChange={(e) => setProfile((s) => ({ ...s, email: e.target.value }))}
              className="w-full bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-primary mt-1" />
          </div>
          <div>
            <label className="text-[10px] text-secondary uppercase tracking-wider">Plan</label>
            <select value={profile?.plan || 'free'} onChange={(e) => setProfile((s) => ({ ...s, plan: e.target.value }))}
              className="w-full bg-elevated border border-border rounded-xl px-3 py-2 text-sm text-primary mt-1">
              <option value="free">Free</option>
              <option value="pro">Pro</option>
            </select>
          </div>
          <button onClick={saveProfile}
            className="bg-accent hover:bg-accent/90 text-primary text-xs font-medium px-4 py-2 rounded-xl transition-colors">
            {profile ? 'Update Profile' : 'Create Profile'}
          </button>
        </div>
      )}

      {activeTab === 'Settings' && settings && (
        <div className="bg-card border border-border rounded-xl p-4 space-y-3 max-w-lg">
          <p className="text-xs text-secondary">Settings fields synced with database.</p>
          <div className="text-xs text-secondary space-y-1">
            {Object.entries(settings).filter(([k]) => !['id','user_id','created_at','updated_at'].includes(k)).map(([k, v]) => (
              <p key={k}><span className="text-primary capitalize">{k.replace(/_/g, ' ')}:</span> {typeof v === 'object' ? JSON.stringify(v) : String(v)}</p>
            ))}
          </div>
          <button onClick={saveSettings}
            className="bg-accent hover:bg-accent/90 text-primary text-xs font-medium px-4 py-2 rounded-xl transition-colors">
            Save Settings
          </button>
        </div>
      )}

      {activeTab === 'Provider Configs' && (
        <div className="space-y-3">
          {providerConfigs.length === 0 ? (
            <p className="text-sm text-secondary">No provider configs for this user.</p>
          ) : (
            providerConfigs.map((cfg) => (
              <ProviderConfigRow key={cfg.id} config={cfg} onSave={saveProviderConfig} onDelete={deleteProviderConfig} />
            ))
          )}
        </div>
      )}

      {activeTab === 'Context' && (
        <div className="bg-card border border-border rounded-xl p-4 space-y-3 max-w-xl">
          {context ? (
            <>
              <div><span className="text-[10px] text-secondary uppercase">Resume:</span><p className="text-sm text-primary mt-1 whitespace-pre-wrap">{context.resume_context || '—'}</p></div>
              <div><span className="text-[10px] text-secondary uppercase">JD:</span><p className="text-sm text-primary mt-1 whitespace-pre-wrap">{context.jd_context || '—'}</p></div>
              <div><span className="text-[10px] text-secondary uppercase">Projects:</span><p className="text-sm text-primary mt-1 whitespace-pre-wrap">{context.project_context || '—'}</p></div>
              <div><span className="text-[10px] text-secondary uppercase">Company:</span><p className="text-sm text-primary mt-1 whitespace-pre-wrap">{context.company_context || '—'}</p></div>
              <div><span className="text-[10px] text-secondary uppercase">Instructions:</span><p className="text-sm text-primary mt-1 whitespace-pre-wrap">{context.custom_instructions || '—'}</p></div>
            </>
          ) : <p className="text-sm text-secondary">No context data.</p>}
        </div>
      )}

      {activeTab === 'Sessions' && (
        <div className="space-y-2">
          {sessions.length === 0 ? <p className="text-sm text-secondary">No sessions.</p> : (
            sessions.map((session) => (
              <div key={session.id} className="bg-card border border-border rounded-xl overflow-hidden">
                <button onClick={() => { if (!answers[session.id]) loadAnswers(session.id) }}
                  className="w-full text-left p-4 hover:bg-elevated/50 transition-colors">
                  <p className="text-sm font-medium text-primary">{session.title || 'Session'}</p>
                  <p className="text-[10px] text-secondary">{session.mode} &middot; {new Date(session.started_at).toLocaleDateString()}</p>
                </button>
                {answers[session.id] && (
                  <div className="border-t border-border px-4 py-3 space-y-2 max-h-60 overflow-y-auto">
                    {answers[session.id].map((a) => (
                      <div key={a.id} className="bg-elevated rounded-lg p-3">
                        <p className="text-xs text-secondary">Q: {a.question}</p>
                        <p className="text-sm text-primary mt-1">{a.answer}</p>
                        <p className="text-[10px] text-secondary mt-1">{a.provider} / {a.model}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'Activity' && (
        <div className="space-y-3">
          <p className="text-sm text-secondary">Recent activity for this user.</p>
          {[...sessions.slice(0, 10)].map((s) => (
            <div key={s.id} className="bg-card border border-border rounded-xl p-3 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <div>
                <p className="text-xs text-primary">{s.title || 'Session'}</p>
                <p className="text-[10px] text-secondary">{new Date(s.started_at).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ProviderConfigRow({ config, onSave, onDelete }) {
  const cfg = config.config || {}
  const [apiKey, setApiKey] = useState(cfg.api_key || '')
  const [enabled, setEnabled] = useState(cfg.enabled !== false)

  const handleSave = () => {
    onSave({
      user_id: config.user_id,
      provider_name: config.provider_name,
      config: { ...cfg, api_key: apiKey, enabled },
      is_enabled: enabled,
    })
  }

  return (
    <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
      <div className="flex-1 space-y-2">
        <h3 className="text-sm font-semibold text-primary capitalize">{config.provider_name.replace(/_/g, ' ')}</h3>
        <ApiKeyInput value={apiKey} onChange={setApiKey} />
        <p className="text-[10px] text-secondary">Model: {cfg.model || '—'} | Enabled: {String(cfg.enabled)}</p>
      </div>
      <div className="flex items-center gap-3">
        <ToggleSwitch checked={enabled} onChange={setEnabled} />
        <button onClick={handleSave} className="text-xs text-accent hover:underline">Save</button>
        <button onClick={() => onDelete(config.id)} className="text-xs text-danger hover:underline">Delete</button>
      </div>
    </div>
  )
}
