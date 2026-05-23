import { useEffect, useState, useCallback, useRef } from 'react'
import { getAdminDb } from '../lib/supabaseAdmin'
import { Users, Activity, Sparkles, Hash, RefreshCw, AlertTriangle, BarChart3, PieChart } from 'lucide-react'
import StatsCard from '../components/StatsCard'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart as RePie, Pie, Cell } from 'recharts'

const PIE_COLORS = ['#FF8C42', '#3B82F6', '#8B7FD9', '#10B981', '#F59E0B', '#EF4444']

async function safeQuery(promise) { try { return await promise } catch { return null } }

let cached = null
function isFresh() { return cached && (Date.now() - cached.at < 15000) }

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, activeSessions: 0, answersToday: 0, tokensThisWeek: 0 })
  const [dailyData, setDailyData] = useState([])
  const [providerData, setProviderData] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const mounted = useRef(true)

  const loadStats = useCallback(async (force) => {
    if (!force && isFresh()) {
      const c = cached
      setStats(c.stats); setDailyData(c.dailyData); setProviderData(c.providerData)
      setLoading(false); return
    }
    setError(null); setLoading(true)
    try {
      const adminDb = getAdminDb()
      if (!adminDb) { setError('Admin client not available'); setLoading(false); return }

      const today = new Date(); today.setHours(0,0,0,0)
      const weekAgo = new Date(today); weekAgo.setDate(weekAgo.getDate() - 7)

      const [authRes, profilesRes, sessionsRes, answersRes] = await Promise.all([
        safeQuery(adminDb.auth.admin.listUsers()),
        safeQuery(adminDb.from('profiles').select('id', { count: 'exact', head: true })),
        safeQuery(adminDb.from('sessions').select('id', { count: 'exact', head: true }).eq('status', 'active')),
        safeQuery(adminDb.from('ai_answers').select('prompt_tokens,completion_tokens,created_at,provider').gte('created_at', weekAgo.toISOString())),
      ])
      if (!mounted.current) return

      let userCount = 0
      if (authRes?.data?.users) userCount = authRes.data.users.length
      else if (profilesRes?.count) userCount = profilesRes.count

      const activeSessions = sessionsRes?.count || 0
      let tokensThisWeek = 0
      const dayMap = {}; const providerMap = {}; let answersTodayCount = 0

      if (answersRes?.data) {
        for (const row of answersRes.data) {
          tokensThisWeek += (row.prompt_tokens || 0) + (row.completion_tokens || 0)
          const day = new Date(row.created_at).toLocaleDateString('en-US', { weekday: 'short' })
          dayMap[day] = (dayMap[day] || 0) + 1
          if (row.provider) providerMap[row.provider] = (providerMap[row.provider] || 0) + 1
          if (new Date(row.created_at) >= today) answersTodayCount++
        }
      }

      const s = { users: userCount, activeSessions, answersToday: answersTodayCount, tokensThisWeek }
      const d = Object.entries(dayMap).map(([n, v]) => ({ name: n, value: v }))
      const p = Object.entries(providerMap).map(([n, v]) => ({ name: n, value: v }))
      cached = { stats: s, dailyData: d, providerData: p, at: Date.now() }
      if (mounted.current) { setStats(s); setDailyData(d); setProviderData(p) }
    } catch (err) { setError(err?.message || 'Failed to load') }
    finally { if (mounted.current) setLoading(false) }
  }, [])

  useEffect(() => { mounted.current = true; loadStats(); return () => { mounted.current = false } }, [loadStats])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--navy)' }}>Dashboard</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--secondary)' }}>Overview of your Piko instance</p>
        </div>
        <button onClick={() => { cached = null; loadStats(true) }}
          className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-lg text-white transition-all duration-150"
          style={{ background: 'var(--gradient-orange)' }}
          onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 12px rgba(255,140,66,0.3)'}
          onMouseLeave={(e) => e.target.style.boxShadow = 'none'}>
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {error && (
        <div className="card p-4 flex items-start gap-3" style={{ borderColor: 'rgba(239,68,68,0.3)' }}>
          <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0 text-danger" />
          <p className="text-sm text-danger">{error}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => <div key={i} className="card p-5"><div className="flex items-center gap-4"><div className="w-11 h-11 skeleton" /><div className="space-y-2 flex-1"><div className="h-7 w-16 skeleton" /><div className="h-3 w-24 skeleton" /></div></div></div>)}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[1,2].map(i => <div key={i} className="card p-5"><div className="h-4 w-40 skeleton mb-4" /><div className="h-[220px] skeleton" /></div>)}
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard icon={Users} label="Total Users" value={stats.users} />
            <StatsCard icon={Activity} label="Active Sessions" value={stats.activeSessions} gradient="var(--gradient-navy)" />
            <StatsCard icon={Sparkles} label="AI Answers Today" value={stats.answersToday} />
            <StatsCard icon={Hash} label="Tokens This Week" value={stats.tokensThisWeek.toLocaleString()} sub="prompt + completion" gradient="var(--gradient-navy)" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card p-5">
              <div className="flex items-center gap-2 pb-4 border-b border-border mb-4">
                <BarChart3 className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <h2 className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>Answers per Day (Last 7 Days)</h2>
              </div>
              {dailyData.length > 0 ? (
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={dailyData}>
                    <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                    <Bar dataKey="value" fill="#FF8C42" radius={[6,6,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : <div className="flex items-center justify-center h-[220px]"><p className="text-sm text-secondary">No data yet</p></div>}
            </div>
            <div className="card p-5">
              <div className="flex items-center gap-2 pb-4 border-b border-border mb-4">
                <PieChart className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <h2 className="text-sm font-semibold" style={{ color: 'var(--navy)' }}>Provider Usage</h2>
              </div>
              {providerData.length > 0 ? (
                <ResponsiveContainer width="100%" height={220}>
                  <RePie>
                    <Pie data={providerData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}
                      label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                      labelLine={{ stroke: '#94A3B8', strokeWidth: 1 }}>
                      {providerData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
                  </RePie>
                </ResponsiveContainer>
              ) : <div className="flex items-center justify-center h-[220px]"><p className="text-sm text-secondary">No data yet</p></div>}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
