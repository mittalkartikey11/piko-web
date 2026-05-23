import { useState } from 'react'
import { getAdminDb } from '../lib/supabaseAdmin'

export function useAdminBulkOps() {
  const [applying, setApplying] = useState(false)
  const [progress, setProgress] = useState({ current: 0, total: 0 })

  const upsertAllUserSettings = async (settings) => {
    setApplying(true)
    try {
      const adminDb = getAdminDb()
      const { data: users } = await adminDb.from('profiles').select('id')
      if (!users) { setApplying(false); return }
      for (let i = 0; i < users.length; i++) {
        await adminDb.from('user_settings').upsert(
          { user_id: users[i].id, ...settings },
          { onConflict: 'user_id' }
        )
        setProgress({ current: i + 1, total: users.length })
      }
    } catch {}
    setApplying(false)
  }

  return { applying, progress, upsertAllUserSettings }
}
