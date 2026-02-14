import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'electric-blue': '#0070f3',
        'electric-blue-dark': '#0057c9',
        'dark': {
          'bg': '#0a0a0a',
          'secondary': '#1a1a1a',
          'tertiary': '#2a2a2a',
        },
        'light': {
          'bg': '#ffffff',
          'secondary': '#f5f5f5',
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#6b7280',
            a: {
              color: '#0070f3',
              '&:hover': {
                color: '#0057c9',
              },
            },
          },
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-subtle': 'bounceSubtle 2s ease-in-out infinite',
        'pulse-electric': 'pulseElectric 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        pulseElectric: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
      backdropBlur: {
        glass: '10px',
      },
      backgroundImage: {
        'gradient-electric': 'linear-gradient(135deg, #0070f3, #00b4ff)',
        'gradient-dark': 'linear-gradient(180deg, #0a0a0a, #1a1a1a)',
      },
      boxShadow: {
        'electric': '0 0 20px rgba(0, 112, 243, 0.3)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.1)',
        'glass-dark': '0 8px 32px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}

export default config