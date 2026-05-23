import { useEffect } from 'react'
import { useAuthStore } from '../store/useAuthStore'
import { useUserHistoryStore } from '../store/useUserHistoryStore'
import SessionCard from '../components/SessionCard'
import LoadingModal from '../components/LoadingModal'
import { Activity } from 'lucide-react'

export default function UserHistoryPage() {
  const user = useAuthStore((s) => s.user)
  const { sessions, loading, fetchSessions } = useUserHistoryStore()

  useEffect(() => {
    if (user) fetchSessions(user.id)
  }, [user])

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-lg font-bold text-primary">Session History</h1>
      {loading ? (
        <LoadingModal message="Loading sessions..." />
      ) : sessions.length === 0 ? (
        <div className="bg-surface border border-default rounded-xl p-8 text-center shadow-soft">
          <Activity className="w-8 h-8 mx-auto mb-2" style={{ color: 'var(--secondary)' }} />
          <p className="text-sm" style={{ color: 'var(--secondary)' }}>No sessions yet.</p>
          <p className="text-xs mt-1" style={{ color: 'var(--secondary)' }}>Start using Piko AI to record your interview sessions.</p>
        </div>
      ) : (
        sessions.map((session) => (
          <SessionCard key={session.id} session={session} />
        ))
      )}
    </div>
  )
}
