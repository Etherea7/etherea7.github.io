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
        // Warm Earth Base
        cream: {
          50: '#FDFCFA',
          100: '#FAF7F2',
          200: '#F0EBE3',
          300: '#E5DDD2',
        },
        // Sage Green
        sage: {
          100: '#E8F0E4',
          200: '#C5D9BC',
          300: '#A3C293',
          400: '#9CAF88',
          500: '#7A9A6A',
          600: '#5C7A4E',
        },
        // Cyan/Teal
        cyan: {
          100: '#E0F4F4',
          200: '#B3E5E5',
          300: '#7EC8C8',
          400: '#5BA3A3',
          500: '#3D8888',
        },
        // Fun Mode Colors
        turquoise: {
          300: '#6EEAEA',
          400: '#40E0D0',
          500: '#48D1CC',
        },
        coral: {
          300: '#FFB3B3',
          400: '#F08080',
          500: '#E06666',
        },
        // Earth Accents
        terracotta: '#C4A484',
        clay: '#D4A574',
        // Text
        charcoal: '#2D3436',
        slate: '#636E72',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        pixel: ['Silkscreen', 'cursive'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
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
    },
  },
  plugins: [],
} satisfies Config
