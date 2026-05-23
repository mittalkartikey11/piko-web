import { create } from 'zustand'

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD

export const useAdminAuthStore = create((set) => ({
  isAdmin: localStorage.getItem('piko_admin') === 'true',

  login(password) {
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem('piko_admin', 'true')
      set({ isAdmin: true })
      return true
    }
    return false
  },

  logout() {
    localStorage.removeItem('piko_admin')
    set({ isAdmin: false })
  },

  resetAll() {
    localStorage.removeItem('piko_admin')
    set({ isAdmin: false })
  },
}))
