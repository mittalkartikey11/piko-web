import { create } from 'zustand'
import { getAdminDb } from '../lib/supabaseAdmin'

export const useAdminUsersStore = create((set) => ({
  users: [],
  loading: false,

  fetchUsers: async () => {
    set({ loading: true })
    try {
      const adminDb = getAdminDb()
      const { data } = await adminDb
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
      set({ users: data || [], loading: false })
    } catch {
      set({ loading: false })
    }
  },

  updateUser: async (userId, updates) => {
    const adminDb = getAdminDb()
    const { error } = await adminDb
      .from('profiles')
      .upsert({ id: userId, ...updates }, { onConflict: 'id' })
    if (error) throw error
    set((s) => ({
      users: s.users.map((u) => (u.id === userId ? { ...u, ...updates } : u)),
    }))
  },
}))
