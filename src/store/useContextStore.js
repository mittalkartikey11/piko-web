import { create } from 'zustand'
import { getSupabase } from '../lib/supabaseUser'

export const useContextStore = create((set) => ({
  context: null,
  loading: false,
  saving: false,

  fetchContext: async (userId) => {
    set({ loading: true })
    const supabase = getSupabase()
    const { data } = await supabase
      .from('user_contexts')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()
    set({ context: data, loading: false })
  },

  saveContext: async (userId, values) => {
    set({ saving: true })
    const supabase = getSupabase()
    const { error } = await supabase
      .from('user_contexts')
      .upsert({ user_id: userId, ...values }, { onConflict: 'user_id' })
    set({ saving: false })
    if (error) throw error
  },
}))
