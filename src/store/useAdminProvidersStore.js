import { create } from 'zustand'
import { getAdminDb } from '../lib/supabaseAdmin'

export const useAdminProvidersStore = create((set) => ({
  configs: [],
  loading: false,

  fetchConfigs: async (providerName) => {
    set({ loading: true })
    const adminDb = getAdminDb()
    const { data } = await adminDb
      .from('provider_configs')
      .select('*')
      .eq('provider_name', providerName)
    set({ configs: data || [], loading: false })
  },

  saveConfig: async (config) => {
    const adminDb = getAdminDb()
    const { error } = await adminDb
      .from('provider_configs')
      .upsert(config, { onConflict: 'user_id,provider_name' })
    if (error) throw error
  },

  applyToAllUsers: async (providerName, configTemplate, onProgress) => {
    const adminDb = getAdminDb()
    const { data: users } = await adminDb.from('profiles').select('id')
    if (!users) return
    for (let i = 0; i < users.length; i++) {
      await adminDb.from('provider_configs').upsert(
        { user_id: users[i].id, provider_name: providerName, ...configTemplate },
        { onConflict: 'user_id,provider_name' }
      )
      if (onProgress) onProgress(i + 1, users.length)
    }
  },
}))
