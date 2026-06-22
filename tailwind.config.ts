import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        scan: '#16A34A',
        surface: '#FFFFFF',
        canvas: '#F9FAFB',
        line: '#E5E7EB',
        ink: '#111827',
        muted: '#6B7280',
        protein: '#3B82F6',
        carbs: '#F59E0B',
        fat: '#94A3B8',
        success: '#16A34A',
        warning: '#D97706',
        danger: '#DC2626'
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif']
      },
      maxWidth: {
        app: '400px'
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.35s ease-out both'
      }
    }
  },
  plugins: []
}

export default config
