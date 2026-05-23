import { useEffect, useState, useCallback } from 'react'
import { getAdminDb } from '../lib/supabaseAdmin'
import { Save, BookOpen, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

function SkeletonCard() {
  return <div className="card p-5 space-y-3"><div className="h-4 w-32 skeleton" /><div className="h-3 w-48 skeleton" /><div className="h-24 skeleton" /><div className="h-9 w-16 skeleton" /></div>
}

export default function AdminPrompts() {
  const [prompts, setPrompts] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const adminDb = getAdminDb()
      const { data, error } = await adminDb.from('prompt_templates').select('*').order('category').order('label')
      if (error) throw error
      setPrompts(data || [])
    } catch (err) { toast.error('Failed to load') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { load() }, [load])

  const upd = (id, content) => setPrompts((p) => p.map((x) => x.id === id ? { ...x, content } : x))
  const tog = (id) => setPrompts((p) => p.map((x) => x.id === id ? { ...x, is_active: !x.is_active } : x))

  const handleSave = async (p) => {
    setSaving(p.id)
    try {
      const adminDb = getAdminDb()
      const { error } = await adminDb.from('prompt_templates').update({ content: p.content, is_active: p.is_active }).eq('id', p.id)
      if (error) throw error
      toast.success(`"${p.label}" saved`)
    } catch (err) { toast.error('Save failed') }
    finally { setSaving(null) }
  }

  const grouped = {}
  for (const p of prompts) { const c = p.category || 'uncategorized'; if (!grouped[c]) grouped[c] = []; grouped[c].push(p) }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>Prompt Templates</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--secondary)' }}>Edit system prompts used by the AI</p>
        </div>
        <button onClick={load}
          className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg text-white transition-all duration-150"
          style={{ background: 'var(--gradient-orange)' }}>
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1,2,3,4].map(i => <SkeletonCard key={i} />)}
        </div>
      ) : prompts.length === 0 ? (
        <div className="card p-10 text-center">
          <BookOpen className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--muted)' }} />
          <p className="text-sm" style={{ color: 'var(--secondary)' }}>No prompt templates found.</p>
        </div>
      ) : (
        Object.entries(grouped).map(([cat, items]) => (
          <div key={cat} className="space-y-3">
            <h2 className="text-sm font-semibold capitalize" style={{ color: 'var(--navy)' }}>
              {cat.replace(/_/g, ' ')}
              <span className="ml-2 text-xs font-normal" style={{ color: 'var(--muted)' }}>({items.length})</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {items.map((p) => (
                <div key={p.id} className="card p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold truncate" style={{ color: 'var(--navy)' }}>{p.label}</h3>
                      <p className="text-[11px] font-mono truncate" style={{ color: 'var(--muted)' }}>{p.key}</p>
                    </div>
                    <button onClick={() => tog(p.id)}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 transition-colors"
                      style={{ background: p.is_active ? 'rgba(255,140,66,0.12)' : 'var(--elevated)', color: p.is_active ? 'var(--accent)' : 'var(--muted)' }}>
                      {p.is_active ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                  <textarea value={p.content} onChange={(e) => upd(p.id, e.target.value)}
                    rows={6}
                    className="w-full mt-1 bg-elevated border border-border rounded-lg px-3 py-2.5 text-xs font-mono leading-relaxed resize-y focus:outline-none transition-colors"
                    style={{ color: 'var(--primary)' }}
                    onFocus={(e) => e.target.style.borderColor = '#FF8C42'}
                    onBlur={(e) => e.target.style.borderColor = ''} />
                  <div className="flex justify-end">
                    <button onClick={() => handleSave(p)} disabled={saving === p.id}
                      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg text-white transition-all duration-150 disabled:opacity-50"
                      style={{ background: 'var(--gradient-orange)' }}>
                      <Save className="w-3.5 h-3.5" /> {saving === p.id ? 'Saving...' : 'Save'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  )
}
