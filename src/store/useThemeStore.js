import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem('piko_theme') || 'light',

  toggleTheme: () => {
    set((s) => {
      const next = s.theme === 'dark' ? 'light' : 'dark'
      localStorage.setItem('piko_theme', next)
      document.documentElement.setAttribute('data-theme', next)
      return { theme: next }
    })
  },

  initTheme: () => {
    const t = localStorage.getItem('piko_theme') || 'light'
    document.documentElement.setAttribute('data-theme', t)
    set({ theme: t })
  },
}))
