import { useState, useEffect } from 'react'
import { Save, Users, Wifi, WifiOff } from 'lucide-react'
import ApiKeyInput from './ApiKeyInput'
import toast from 'react-hot-toast'

export default function ProviderCard({ name, type, config, onSave, onApplyAll, applying }) {
  const cfg = config?.config || {}
  const [apiKey, setApiKey] = useState('')
  const [enabled, setEnabled] = useState(true)
  const [model, setModel] = useState('')
  const [temperature, setTemperature] = useState(0.3)
  const [language, setLanguage] = useState('en')
  const [maxDelay, setMaxDelay] = useState(2.0)
  const [operatingPoint, setOperatingPoint] = useState('enhanced')

  useEffect(() => {
    if (config?.config) {
      setApiKey(cfg.api_key || '')
      setEnabled(cfg.enabled !== false)
      setModel(cfg.model || '')
      setTemperature(cfg.temperature ?? 0.3)
      setLanguage(cfg.language || 'en')
      setMaxDelay(cfg.max_delay ?? 2.0)
      setOperatingPoint(cfg.operating_point || 'enhanced')
    }
  }, [config])

  const handleSave = async () => {
    const newConfig = {
      api_key: apiKey, enabled,
      ...(type === 'llm' && { model, temperature }),
      ...(type === 'stt' && { model, language }),
      ...(type === 'stt' && name === 'speechmatics' && { max_delay: maxDelay, operating_point: operatingPoint }),
      ...(type === 'vision' && { model }),
    }
    try {
      await onSave({ config: newConfig, is_enabled: enabled })
      toast.success(`${name} config saved`)
    } catch { toast.error('Failed to save') }
  }

  return (
    <div className="card card-hover p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'var(--gradient-orange)', opacity: 0.12 }}>
            {enabled ? <Wifi className="w-4 h-4" style={{ color: 'var(--accent)' }} /> : <WifiOff className="w-4 h-4" style={{ color: 'var(--muted)' }} />}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold truncate" style={{ color: 'var(--navy)' }}>{name.replace(/_/g, ' ')}</h3>
            <p className="text-[10px]" style={{ color: 'var(--muted)' }}>{type.toUpperCase()}</p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="sr-only peer" />
          <div className="w-8 h-4.5 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:w-3.5 after:h-3.5 after:rounded-full after:bg-white after:transition-all"
            style={{ background: enabled ? 'var(--accent)' : 'var(--border)' }} />
        </label>
      </div>

      <ApiKeyInput value={apiKey} onChange={setApiKey} />

      {type !== 'vision' && (
        <div>
          <label className="text-[11px] font-medium" style={{ color: 'var(--secondary)' }}>Model</label>
          <input value={model} onChange={(e) => setModel(e.target.value)}
            className="w-full mt-1 bg-elevated border border-border rounded-lg px-3 py-2 text-sm transition-colors"
            style={{ color: 'var(--primary)' }}
            onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
            onBlur={(e) => e.target.style.borderColor = ''} />
        </div>
      )}

      {type === 'llm' && (
        <div>
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-medium" style={{ color: 'var(--secondary)' }}>Temperature</label>
            <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>{temperature.toFixed(1)}</span>
          </div>
          <input type="range" min="0" max="1" step="0.1" value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full mt-1 accent-accent" style={{ accentColor: '#FF8C42' }} />
        </div>
      )}

      {type === 'stt' && (
        <>
          <div>
            <label className="text-[11px] font-medium" style={{ color: 'var(--secondary)' }}>Language</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}
              className="w-full mt-1 bg-elevated border border-border rounded-lg px-3 py-2 text-sm"
              style={{ color: 'var(--primary)' }}>
              {['en', 'hi', 'es', 'fr', 'de'].map((l) => (
                <option key={l} value={l}>{l.toUpperCase()}</option>
              ))}
            </select>
          </div>
          {name === 'speechmatics' && (
            <>
              <div>
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-medium" style={{ color: 'var(--secondary)' }}>Max Delay</label>
                  <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>{maxDelay.toFixed(1)}s</span>
                </div>
                <input type="range" min="0.7" max="4.0" step="0.1" value={maxDelay}
                  onChange={(e) => setMaxDelay(parseFloat(e.target.value))} className="w-full mt-1" style={{ accentColor: '#FF8C42' }} />
              </div>
              <div>
                <label className="text-[11px] font-medium" style={{ color: 'var(--secondary)' }}>Operating Point</label>
                <select value={operatingPoint} onChange={(e) => setOperatingPoint(e.target.value)}
                  className="w-full mt-1 bg-elevated border border-border rounded-lg px-3 py-2 text-sm"
                  style={{ color: 'var(--primary)' }}>
                  <option value="enhanced">Enhanced</option>
                  <option value="standard">Standard</option>
                </select>
              </div>
            </>
          )}
        </>
      )}

      <div className="flex gap-2 pt-1">
        <button onClick={handleSave}
          className="flex-1 flex items-center justify-center gap-1.5 text-white text-xs font-semibold px-3 py-2.5 rounded-lg transition-all duration-150"
          style={{ background: 'var(--gradient-orange)' }}
          onMouseEnter={(e) => e.target.style.boxShadow = '0 4px 12px rgba(255,140,66,0.3)'}
          onMouseLeave={(e) => e.target.style.boxShadow = 'none'}>
          <Save className="w-3.5 h-3.5" /> Save
        </button>
        <button onClick={onApplyAll} disabled={applying}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2.5 rounded-lg transition-all duration-150 disabled:opacity-50"
          style={{ background: 'var(--elevated)', color: 'var(--primary)' }}
          onMouseEnter={(e) => e.target.style.background = 'var(--border)'}
          onMouseLeave={(e) => e.target.style.background = 'var(--elevated)'}>
          <Users className="w-3.5 h-3.5" /> {applying ? 'Applying...' : 'Apply to All'}
        </button>
      </div>
    </div>
  )
}
