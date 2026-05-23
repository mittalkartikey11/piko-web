import { useState } from 'react'

export default function ContextSection({ label, value, onChange, charLimit }) {
  const [focused, setFocused] = useState(false)
  const len = value?.length || 0
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium" style={{ color: 'var(--navy)' }}>{label}</label>
        {charLimit && (
          <span className={`text-[10px] ${len > charLimit ? 'text-danger' : ''}`} style={len <= charLimit ? { color: 'var(--secondary)' } : {}}>
            {len}/{charLimit}
          </span>
        )}
      </div>
      <textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={4}
        className="w-full bg-raised border rounded-xl px-3 py-2 text-sm resize-none focus:outline-none transition-colors"
        style={{
          color: 'var(--primary)',
          borderColor: focused ? 'var(--accent)' : 'var(--border)',
        }}
      />
    </div>
  )
}
