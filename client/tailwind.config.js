/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bgMain: '#050505',
        bgSecondary: '#101014',
        purple: { DEFAULT: '#8000FF', light: '#9A33FF' },
        magenta: '#D000FF',
        orange: '#FF8A45',
        textPrimary: '#FFFFFF',
        textSecondary: '#A1A1AA',
        border: '#292929',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(128,0,255,0.5), 0 0 60px rgba(128,0,255,0.2)',
        'glow-magenta': '0 0 20px rgba(208,0,255,0.5)',
        'glow-orange': '0 0 20px rgba(255,138,69,0.5)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #8000FF, #D000FF)',
        'gradient-orange': 'linear-gradient(135deg, #FF8A45, #D000FF)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
