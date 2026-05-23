import { create } from 'zustand'
import { getSupabase } from '../lib/supabaseUser'

export const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  loading: true,
  configError: null,

  initializeAuth: async () => {
    // Safety timeout — force loading off after 4s
    const safetyTimer = setTimeout(() => {
      if (get().loading) set({ loading: false })
    }, 4000)

    try {
      const supabase = getSupabase()
      const { data: { session }, error } = await supabase.auth.getSession()
      clearTimeout(safetyTimer)

      if (error) {
        // Invalid session — clear and show login
        await supabase.auth.signOut().catch(() => {})
        set({ loading: false })
        return
      }

      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle()
        set({ user: session.user, profile, loading: false })
      } else {
        set({ loading: false })
      }

      supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
          try {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .maybeSingle()
            set({ user: session.user, profile })
          } catch {
            set({ user: session.user })
          }
        } else {
          set({ user: null, profile: null })
        }
      })
    } catch (err) {
      clearTimeout(safetyTimer)
      const msg = err.message || ''
      if (msg.includes('not configured') || msg.includes('Invalid API key')) {
        set({ loading: false, configError: msg })
      } else {
        set({ loading: false })
      }
    }
  },

  login: async (email, password) => {
    const supabase = getSupabase()
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle()
    set({ user: data.user, profile })
    return data
  },

  signup: async (email, password, full_name) => {
    const supabase = getSupabase()
    const { data, error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name } },
    })
    if (error) throw error
    if (data.user) {
      await supabase.from('profiles').insert({
        id: data.user.id,
        full_name,
        email,
      })
    }
    return data
  },

  logout: async () => {
    try {
      const supabase = getSupabase()
      await supabase.auth.signOut()
    } catch {}
    set({ user: null, profile: null })
  },
}))
