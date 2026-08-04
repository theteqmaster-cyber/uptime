/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gk: {
          bg: 'hsl(250, 24%, 9%)',
          card: 'rgba(25, 22, 42, 0.65)',
          'card-hover': 'rgba(38, 33, 64, 0.8)',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(167, 139, 250, 0.3)',
          purple: {
            500: '#8B5CF6',
            600: '#7C3AED',
            700: '#6D28D9',
            glow: 'rgba(124, 58, 237, 0.35)',
          },
          emerald: {
            500: '#10B981',
            glow: 'rgba(16, 185, 129, 0.35)',
          },
          amber: {
            500: '#F59E0B',
            glow: 'rgba(245, 158, 11, 0.35)',
          },
          rose: {
            500: '#EF4444',
            glow: 'rgba(239, 68, 68, 0.35)',
          }
        }
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 0 25px -5px rgba(124, 58, 237, 0.4)',
        'glow-emerald': '0 0 20px -5px rgba(16, 185, 129, 0.4)',
        'glow-amber': '0 0 20px -5px rgba(245, 158, 11, 0.4)',
        'glow-rose': '0 0 20px -5px rgba(239, 68, 68, 0.4)',
      },
    },
  },
  plugins: [],
};
