/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0D0D0D',
          light: '#141414',
          dark: '#080808',
        },
        charcoal: {
          DEFAULT: '#242424',
          light: '#333333',
          dark: '#1A1A1A',
        },
        gold: {
          DEFAULT: '#B89B72',
          light: '#CEB590',
          dark: '#9A7D55',
          hover: '#C7AC85',
        },
        ivory: {
          DEFAULT: '#F5F2EB',
          muted: '#D8D4CA',
          dark: '#B0ACA2',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.2em',
        luxury: '0.15em',
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
        'gold-glow': '0 0 35px -5px rgba(184, 155, 114, 0.25)',
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'border-beam': 'border-beam calc(var(--duration)*1s) infinite linear',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'border-beam': {
          '100%': {
            offsetDistance: '100%',
          },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
