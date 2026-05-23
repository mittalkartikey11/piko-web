import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { useContextStore } from '../store/useContextStore'
import { Save } from 'lucide-react'
import ContextSection from '../components/ContextSection'
import LoadingModal from '../components/LoadingModal'
import toast from 'react-hot-toast'

export default function UserContextPage() {
  const user = useAuthStore((s) => s.user)
  const { context, loading, saving, fetchContext, saveContext } = useContextStore()
  const [values, setValues] = useState({
    resume_context: '', jd_context: '', project_context: '',
    company_context: '', custom_instructions: '',
  })

  useEffect(() => { if (user) fetchContext(user.id) }, [user])
  useEffect(() => {
    if (context) setValues({
      resume_context: context.resume_context || '',
      jd_context: context.jd_context || '',
      project_context: context.project_context || '',
      company_context: context.company_context || '',
      custom_instructions: context.custom_instructions || '',
    })
  }, [context])

  const handleSave = async () => {
    try { await saveContext(user.id, values); toast.success('Context saved') }
    catch { toast.error('Failed to save') }
  }

  const fields = [
    { key: 'resume_context', label: 'Resume / Background' },
    { key: 'jd_context', label: 'Job Description' },
    { key: 'project_context', label: 'Projects' },
    { key: 'company_context', label: 'Company Notes' },
    { key: 'custom_instructions', label: 'Custom Instructions' },
  ]

  if (loading) return <LoadingModal message="Loading your context..." />

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>My Context</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--secondary)' }}>Manage your interview context and preferences</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-1.5 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-all duration-150 disabled:opacity-50"
          style={{ background: 'var(--gradient-orange)' }}
          onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 12px rgba(255,140,66,0.3)'}
          onMouseLeave={(e) => e.target.style.boxShadow = 'none'}>
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save All'}
        </button>
      </div>
      <div className="space-y-4">
        {fields.map((f) => (
          <ContextSection key={f.key} label={f.label} value={values[f.key]} onChange={(v) => setValues((s) => ({ ...s, [f.key]: v }))} />
        ))}
      </div>
    </div>
  )
}
