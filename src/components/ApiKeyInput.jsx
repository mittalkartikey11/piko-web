import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function ApiKeyInput({ value, onChange, placeholder }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || 'Enter API key...'}
        className="w-full bg-raised border border-default rounded-xl px-3 py-2 text-sm text-primary pr-10 focus:outline-none focus:border-accent/50 transition-colors"
      />
      <button type="button" onClick={() => setShow(!show)}
        className="absolute right-2 top-1/2 -translate-y-1/2 transition-colors"
        style={{ color: 'var(--secondary)' }}>
        {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  )
}
