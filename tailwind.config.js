/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Great Trail brand palette
        turf: {
          50:  '#f0f7f2',
          100: '#d6ece0',
          200: '#aed9c1',
          300: '#7cbfa0',
          400: '#4da07c',
          500: '#2e7d5a',
          600: '#1a5c41',
          700: '#1a3a2a',  // primary dark green
          800: '#142e21',
          900: '#0d1f16',
        },
        gold: {
          300: '#f0d078',
          400: '#e8bb3a',
          500: '#c99a18',  // accent gold
          600: '#a07a0e',
        },
        cream: {
          50:  '#fdfbf7',
          100: '#f5f0e8',  // app background
          200: '#ede4d0',
          300: '#ddd0b4',
        },
        fairway: '#2e7d5a',
        flag:    '#c99a18',
      },
      fontFamily: {
        display: ['Georgia', 'Times New Roman', 'serif'],
        sans:    ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'card':  '0 2px 12px rgba(26,58,42,0.10)',
        'card-lg': '0 4px 24px rgba(26,58,42,0.15)',
        'nav':   '0 -1px 0 rgba(0,0,0,0.08), 0 -4px 16px rgba(0,0,0,0.06)',
      },
      screens: {
        // Mobile-first; most styles target xs/sm
        xs: '375px',
      },
    },
  },
  plugins: [],
}
