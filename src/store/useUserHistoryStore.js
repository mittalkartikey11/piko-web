import { create } from 'zustand'
import { getSupabase } from '../lib/supabaseUser'

export const useUserHistoryStore = create((set) => ({
  sessions: [],
  answers: {},
  loading: false,

  fetchSessions: async (userId) => {
    set({ loading: true })
    const supabase = getSupabase()
    const { data } = await supabase
      .from('sessions')
      .select('*')
      .eq('user_id', userId)
      .order('started_at', { ascending: false })
      .limit(50)
    set({ sessions: data || [], loading: false })
  },

  fetchAnswers: async (sessionId) => {
    const supabase = getSupabase()
    const { data } = await supabase
      .from('ai_answers')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })
    set((s) => ({ answers: { ...s.answers, [sessionId]: data || [] } }))
  },
}))
