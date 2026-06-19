/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A1A',
        secondary: '#8B7355',
        accent: '#C9A876',
        background: '#FDFCFA',
        surface: '#F5F2ED',
        text: '#2D2D2D',
        'text-muted': '#6B6B6B',
        border: '#E8E3DC',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tight: '-0.03em',
        tighter: '-0.02em',
      },
      lineHeight: {
        tight: '1.1',
        snug: '1.2',
      },
    },
  },
  plugins: [],
}
