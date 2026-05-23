export default function StatsCard({ icon: Icon, label, value, sub, gradient }) {
  return (
    <div className="card card-hover p-5">
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: gradient || 'var(--gradient-orange)', opacity: 0.12 }}>
          <Icon className="w-5 h-5" style={{ color: gradient ? '#3B82F6' : 'var(--accent)' }} />
        </div>
        <div className="min-w-0">
          <p className="text-2xl font-bold" style={{ color: 'var(--navy)' }}>{value}</p>
          <p className="text-xs mt-0.5" style={{ color: 'var(--secondary)' }}>{label}</p>
          {sub && <p className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>{sub}</p>}
        </div>
      </div>
    </div>
  )
}
