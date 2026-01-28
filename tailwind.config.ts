import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Terminal Theme
        terminal: {
          bg: 'var(--terminal-bg)',
          'bg-secondary': 'var(--terminal-bg-secondary)',
          'bg-elevated': 'var(--terminal-bg-elevated)',
          green: 'var(--terminal-green)',
          'green-dim': 'var(--terminal-green-dim)',
          cyan: 'var(--terminal-cyan)',
          yellow: 'var(--terminal-yellow)',
          magenta: 'var(--terminal-magenta)',
          orange: 'var(--terminal-orange)',
          red: 'var(--terminal-red)',
          text: 'var(--terminal-text)',
          'text-muted': 'var(--terminal-text-muted)',
          'text-subtle': 'var(--terminal-text-subtle)',
          border: 'var(--terminal-border)',
          scrollbar: 'var(--terminal-scrollbar)',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        pixel: ['Silkscreen', 'cursive'],
      },
      animation: {
        'cursor-blink': 'blink 1s step-end infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.3s ease-out forwards',
        'slide-in-right': 'slideInRight 0.3s ease-out forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        glowPulse: {
          '0%, 100%': { textShadow: '0 0 2px var(--terminal-green-glow)' },
          '50%': { textShadow: '0 0 8px var(--terminal-green-glow), 0 0 12px var(--terminal-green-glow)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
} satisfies Config
