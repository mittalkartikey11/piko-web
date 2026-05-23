import { create } from 'zustand'
import { getAdminDb } from '../lib/supabaseAdmin'

export const useAdminSettingsStore = create((set) => ({
  applying: false,
  progress: { current: 0, total: 0 },

  applyToAllUsers: async (settings, onProgress) => {
    set({ applying: true, progress: { current: 0, total: 0 } })
    const adminDb = getAdminDb()
    const { data: users } = await adminDb.from('profiles').select('id')
    if (!users) { set({ applying: false }); return }
    for (let i = 0; i < users.length; i++) {
      await adminDb.from('user_settings').upsert(
        { user_id: users[i].id, ...settings },
        { onConflict: 'user_id' }
      )
      const current = i + 1
      set({ progress: { current, total: users.length } })
      if (onProgress) onProgress(current, users.length)
    }
    set({ applying: false })
  },

  applyToUser: async (userId, settings) => {
    const adminDb = getAdminDb()
    const { error } = await adminDb
      .from('user_settings')
      .upsert({ user_id: userId, ...settings }, { onConflict: 'user_id' })
    if (error) throw error
  },
}))
