import { useState } from 'react'
import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react'
import { useUserHistoryStore } from '../store/useUserHistoryStore'

export default function SessionCard({ session }) {
  const [expanded, setExpanded] = useState(false)
  const { answers, fetchAnswers } = useUserHistoryStore()
  const sessionAnswers = answers[session.id]

  const handleToggle = () => {
    if (!expanded && !sessionAnswers) {
      fetchAnswers(session.id)
    }
    setExpanded(!expanded)
  }

  return (
    <div className="bg-surface border border-default rounded-xl overflow-hidden shadow-soft transition-all duration-150 hover:shadow-soft-lg">
      <button onClick={handleToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-raised/50 transition-colors">
        <div className="text-left">
          <p className="text-sm font-medium text-primary">{session.title || 'Untitled Session'}</p>
          <p className="text-[10px] mt-0.5" style={{ color: 'var(--secondary)' }}>
            {session.mode} &middot; {new Date(session.started_at).toLocaleDateString()} &middot; {session.status}
          </p>
        </div>
        {expanded ? <ChevronDown className="w-4 h-4" style={{ color: 'var(--secondary)' }} />
                  : <ChevronRight className="w-4 h-4" style={{ color: 'var(--secondary)' }} />}
      </button>
      {expanded && (
        <div className="border-t border-default px-4 py-3 space-y-2 max-h-80 overflow-y-auto">
          {!sessionAnswers ? (
            <p className="text-xs" style={{ color: 'var(--secondary)' }}>Loading...</p>
          ) : sessionAnswers.length === 0 ? (
            <p className="text-xs" style={{ color: 'var(--secondary)' }}>No AI answers in this session.</p>
          ) : (
            sessionAnswers.map((a) => (
              <div key={a.id} className="bg-raised rounded-lg p-3 space-y-1">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <div>
                    <p className="text-xs font-medium" style={{ color: 'var(--secondary)' }}>Q: {a.question}</p>
                    <p className="text-sm text-primary mt-1">{a.answer}</p>
                    <p className="text-[10px] mt-1" style={{ color: 'var(--secondary)' }}>
                      {a.provider} / {a.model} &middot; {(a.prompt_tokens || 0) + (a.completion_tokens || 0)} tokens &middot; {a.latency_ms}ms
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
