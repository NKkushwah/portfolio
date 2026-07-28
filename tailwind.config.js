/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#070B14',
        'bg-soft': '#0F1826',
        surface: 'rgba(255,255,255,0.04)',
        primary: {
          DEFAULT: '#14B8A6',
          50: '#F0FDFA',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
        },
        accent: {
          DEFAULT: '#FF6B4A',
          400: '#FF9472',
          500: '#FF6B4A',
        },
        secondary: '#9AA5C0',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-glow':
          'radial-gradient(circle at 20% 20%, rgba(20,184,166,0.20), transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,107,74,0.16), transparent 40%), radial-gradient(circle at 50% 100%, rgba(250,204,21,0.10), transparent 45%)',
        'gradient-primary': 'linear-gradient(135deg, #14B8A6 0%, #FF6B4A 60%, #FACC15 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(20,184,166,0.35)',
        'glow-accent': '0 0 40px rgba(255,107,74,0.35)',
        glass: '0 8px 32px 0 rgba(0,0,0,0.37)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'spin-slower': 'spin 20s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        blink: 'blink 1s step-end infinite',
        marquee: 'marquee 30s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}
