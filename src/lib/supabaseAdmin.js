import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const serviceKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY

const isConfigValid = supabaseUrl && serviceKey && supabaseUrl !== 'your-supabase-url' && serviceKey !== 'your-service-role-key'

export const adminDb = isConfigValid
  ? createClient(supabaseUrl, serviceKey, { auth: { storageKey: 'piko-admin-auth' } })
  : null

export function getAdminDb() {
  if (!adminDb) throw new Error('Service role key not configured. Set VITE_SUPABASE_SERVICE_ROLE_KEY in .env')
  return adminDb
}
