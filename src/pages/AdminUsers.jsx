import { useEffect, useState } from 'react'
import { getAdminDb } from '../lib/supabaseAdmin'
import UserRow from '../components/UserRow'
import { Search } from 'lucide-react'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => { fetchUsers() }, [])

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const adminDb = getAdminDb()
      // 1. Get auth users (has emails)
      const { data: authData } = await adminDb.auth.admin.listUsers()
      const authUsers = authData?.users || []

      // 2. Get profiles (has full_name, plan)
      const { data: profiles } = await adminDb.from('profiles').select('*')
      const profileMap = {}
      for (const p of profiles || []) profileMap[p.id] = p

      // 3. Get latest session date per user
      const { data: sessions } = await adminDb.from('sessions').select('user_id,started_at').order('started_at', { ascending: false })
      const lastActiveMap = {}
      for (const s of sessions || []) {
        if (!lastActiveMap[s.user_id]) lastActiveMap[s.user_id] = s.started_at
      }

      // 4. Merge
      const merged = authUsers.map((u) => ({
        id: u.id,
        email: u.email,
        full_name: profileMap[u.id]?.full_name || u.user_metadata?.full_name || '',
        plan: profileMap[u.id]?.plan || 'free',
        last_active: lastActiveMap[u.id] || u.created_at,
        created_at: u.created_at,
      }))

      // Also add users with data but no auth entry (edge case)
      for (const [uid, profile] of Object.entries(profileMap)) {
        if (!merged.find((m) => m.id === uid)) {
          merged.push({
            id: uid,
            email: profile.email || '',
            full_name: profile.full_name || '',
            plan: profile.plan || 'free',
            last_active: lastActiveMap[uid] || null,
            created_at: profile.created_at,
          })
        }
      }

      merged.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      setUsers(merged)
    } catch (err) {
      console.error('fetchUsers error:', err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = users.filter((u) =>
    (u.full_name || '').toLowerCase().includes(search.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-primary">All Users ({users.length})</h1>
      </div>
      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full bg-elevated border border-border rounded-xl pl-9 pr-3 py-2 text-sm text-primary focus:outline-none focus:border-accent/50" />
      </div>
      {loading ? (
        <p className="text-sm text-secondary">Loading...</p>
      ) : (
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-[10px] text-secondary uppercase tracking-wider">
                <th className="text-left py-3 px-4 font-medium">Name</th>
                <th className="text-left py-3 px-4 font-medium">Email</th>
                <th className="text-left py-3 px-4 font-medium">Plan</th>
                <th className="text-left py-3 px-4 font-medium">Last Active</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <UserRow key={user.id} user={user} />
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-sm text-secondary p-4 text-center">No users found.</p>
          )}
        </div>
      )}
    </div>
  )
}
