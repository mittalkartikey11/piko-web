/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        card: 'var(--card)',
        elevated: 'var(--elevated)',
        border: 'var(--border)',
        accent: '#7C3AED',
        'accent-hover': 'var(--accent-hover)',
        success: '#10B981',
        danger: '#EF4444',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': 'var(--shadow)',
        'soft-lg': 'var(--shadow-lg)',
      },
    },
  },
  plugins: [],
}
