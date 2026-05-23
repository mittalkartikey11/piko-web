import { Sparkles } from 'lucide-react'

export default function LoadingModal({ message }) {
  return (
    <div className="fixed inset-0 bg-base/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-surface border border-default rounded-2xl p-8 shadow-soft-lg flex flex-col items-center gap-4 min-w-[240px]">
        <div className="relative">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Sparkles className="w-6 h-6" style={{ color: 'var(--accent)' }} />
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4">
            <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
        <p className="text-sm font-medium text-primary">{message || 'Loading...'}</p>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-accent/40 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-accent/60 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  )
}
