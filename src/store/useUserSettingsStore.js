import { create } from 'zustand'
import { getSupabase } from '../lib/supabaseUser'

export const useUserSettingsStore = create((set) => ({
  settings: null,
  loading: false,

  fetchSettings: async (userId) => {
    set({ loading: true })
    const supabase = getSupabase()
    const { data } = await supabase
      .from('user_settings')
      .select('*')
      .eq('user_id', userId)
      .single()
    set({ settings: data, loading: false })
  },

  updateSettings: async (userId, updates) => {
    const supabase = getSupabase()
    const { error } = await supabase
      .from('user_settings')
      .upsert({ user_id: userId, ...updates }, { onConflict: 'user_id' })
    if (error) throw error
    set((s) => ({ settings: { ...s.settings, ...updates } }))
  },
}))
