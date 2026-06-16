/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e6eef7',
          100: '#ccddef',
          200: '#99bbde',
          300: '#6699ce',
          400: '#3377bd',
          500: '#0055ad',
          600: '#004489',
          700: '#003365',
          800: '#002240',
          900: '#0a1628',
          950: '#050b14',
        },
        gold: {
          50: '#fefaf5',
          100: '#fdf5eb',
          200: '#fbe6cd',
          300: '#f5e6d3',
          400: '#e8d4b8',
          500: '#d4a574',
          600: '#c89352',
          700: '#b8860b',
          800: '#8b6508',
          900: '#5e4405',
        },
        dark: {
          bg: '#0a1628',
          card: '#0f1e33',
          border: '#1a2b42',
        },
        primary: {
          50: '#fefaf5',
          100: '#fdf5eb',
          200: '#fbe6cd',
          300: '#f5e6d3',
          400: '#e8d4b8',
          500: '#d4a574',
          600: '#c89352',
          700: '#b8860b',
          800: '#8b6508',
          900: '#5e4405',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
        },
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          'from': { opacity: '0', transform: 'scale(0.9)' },
          'to': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        }
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(10, 22, 40, 0.4)',
        'soft-lg': '0 4px 16px rgba(10, 22, 40, 0.5)',
        'glow': '0 0 20px rgba(212, 165, 116, 0.5)',
        'glow-lg': '0 0 30px rgba(212, 165, 116, 0.7)',
      }
    },
  },
  plugins: [],
}
