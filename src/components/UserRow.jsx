import { useNavigate } from 'react-router-dom'

export default function UserRow({ user }) {
  const navigate = useNavigate()
  return (
    <tr
      onClick={() => navigate(`/admin/users/${user.id}`)}
      className="border-b border-default hover:bg-raised/50 cursor-pointer transition-colors"
    >
      <td className="py-3 px-4 text-sm text-primary">{user.full_name || '—'}</td>
      <td className="py-3 px-4 text-sm" style={{ color: 'var(--secondary)' }}>{user.email || '—'}</td>
      <td className="py-3 px-4">
        <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium"
          style={{
            background: user.plan === 'pro' ? 'var(--success)' : 'var(--elevated)',
            color: user.plan === 'pro' ? 'white' : 'var(--secondary)',
            opacity: 0.9
          }}>
          {user.plan || 'free'}
        </span>
      </td>
      <td className="py-3 px-4 text-[10px]" style={{ color: 'var(--secondary)' }}>
        {user.last_active ? new Date(user.last_active).toLocaleDateString() : '—'}
      </td>
    </tr>
  )
}
