import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isConfigValid = supabaseUrl && anonKey && supabaseUrl !== 'your-supabase-url' && anonKey !== 'your-supabase-anon-key'

export const supabase = isConfigValid
  ? createClient(supabaseUrl, anonKey)
  : null

export function getSupabase() {
  if (!supabase) throw new Error('Supabase anon key not configured. Set VITE_SUPABASE_ANON_KEY in .env')
  return supabase
}
