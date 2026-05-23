import { useState, useEffect, useCallback } from 'react'
import { getAdminDb } from '../lib/supabaseAdmin'
import ProviderCard from '../components/ProviderCard'
import { Server, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

const TABS = ['LLM', 'STT', 'Vision', 'Other']

function inferType(name) {
  const n = name.toLowerCase()
  if (n.includes('vision') || n.endsWith('_vision')) return 'vision'
  if (n.includes('whisper') || n === 'deepgram' || n === 'speechmatics' || n === 'soniox' || n === 'local_whisper') return 'stt'
  return 'llm'
}

function SkeletonCard() {
  return (
    <div className="card p-5 space-y-4">
      <div className="flex items-center justify-between"><div className="h-4 w-28 skeleton" /><div className="h-5 w-9 skeleton" /></div>
      <div className="h-10 skeleton" /><div className="h-10 skeleton" />
      <div className="flex gap-2"><div className="flex-1 h-10 skeleton" /><div className="flex-1 h-10 skeleton" /></div>
    </div>
  )
}

export default function AdminProviders() {
  const [activeTab, setActiveTab] = useState('LLM')
  const [applying, setApplying] = useState(null)
  const [configs, setConfigs] = useState({})
  const [groups, setGroups] = useState({ llm: [], stt: [], vision: [], other: [] })
  const [loading, setLoading] = useState(true)

  const loadAll = useCallback(async () => {
    setLoading(true)
    try {
      const adminDb = getAdminDb()
      const [configRes, answerRes] = await Promise.allSettled([
        adminDb.from('provider_configs').select('provider_name'),
        adminDb.from('ai_answers').select('provider'),
      ])
      const names = new Set()
      for (const r of (configRes.status === 'fulfilled' ? configRes.value?.data : []) || []) { if (r.provider_name) names.add(r.provider_name) }
      for (const r of (answerRes.status === 'fulfilled' ? answerRes.value?.data : []) || []) { if (r.provider) names.add(r.provider) }

      const g = { llm: [], stt: [], vision: [], other: [] }
      for (const n of names) g[inferType(n)].push(n)
      for (const k of Object.keys(g)) g[k].sort()
      setGroups(g)

      const current = g[activeTab.toLowerCase()] || []
      if (current.length > 0) {
        const { data } = await adminDb.from('provider_configs').select('*').in('provider_name', current)
        const m = {}; for (const r of data || []) m[r.provider_name] = r; setConfigs(m)
      } else { setConfigs({}) }
    } catch (err) { toast.error('Failed to load providers') }
    finally { setLoading(false) }
  }, [activeTab])

  useEffect(() => { loadAll() }, [loadAll])

  const list = groups[activeTab.toLowerCase()] || []

  const handleSave = async (name, cfg) => {
    try {
      const adminDb = getAdminDb()
      const existing = configs[name]
      const { error } = await adminDb.from('provider_configs').upsert({
        id: existing?.id, user_id: existing?.user_id || '00000000-0000-0000-0000-000000000000',
        provider_name: name, config: cfg.config, is_enabled: cfg.is_enabled,
      }, { onConflict: 'user_id,provider_name' })
      if (error) throw error
      toast.success(`${name} saved`); loadAll()
    } catch (err) { toast.error('Save failed: ' + err.message) }
  }

  const handleApplyAll = async (name) => {
    setApplying(name)
    try {
      const adminDb = getAdminDb()
      const { data: users } = await adminDb.from('profiles').select('id')
      if (!users?.length) { toast.error('No users found'); return }
      for (const u of users) {
        await adminDb.from('provider_configs').upsert(
          { user_id: u.id, provider_name: name, config: { api_key: '', enabled: true }, is_enabled: true },
          { onConflict: 'user_id,provider_name' }
        )
      }
      toast.success(`Applied ${name} to ${users.length} users`)
    } catch (err) { toast.error('Failed: ' + err.message) }
    finally { setApplying(null) }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>Providers</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--secondary)' }}>Manage LLM, STT, and Vision provider configs</p>
        </div>
        <button onClick={loadAll}
          className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg text-white transition-all duration-150"
          style={{ background: 'var(--gradient-orange)' }}>
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      <div className="flex gap-1 bg-card rounded-lg p-1 w-fit border border-border">
        {TABS.map((tab) => {
          const count = groups[tab.toLowerCase()]?.length || 0
          return (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === tab ? 'text-white' : 'text-secondary hover:text-primary'
              }`}
              style={activeTab === tab ? { background: 'var(--gradient-orange)' } : {}}>
              {tab} <span className="ml-1 opacity-60">({count})</span>
            </button>
          )
        })}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1,2,3,4].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : list.length === 0 ? (
        <div className="card p-10 text-center">
          <Server className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--muted)' }} />
          <p className="text-sm" style={{ color: 'var(--secondary)' }}>No providers in this category.</p>
          <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>Add entries to provider_configs in Supabase.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map((name) => (
            <ProviderCard key={name} name={name} type={activeTab.toLowerCase()}
              config={configs[name]} onSave={(c) => handleSave(name, c)}
              onApplyAll={() => handleApplyAll(name)} applying={applying === name} />
          ))}
        </div>
      )}
    </div>
  )
}
