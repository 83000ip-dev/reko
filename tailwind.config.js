/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fbf7ef',
          100: '#f5ecd8',
          200: '#ead7ab',
          300: '#debc74',
          400: '#d4a243',
          500: '#c98f22',
          600: '#a87020',
          700: '#8a5a22',
          800: '#724a25',
          900: '#5f3e25',
        },
      },
      fontFamily: {
        arabic: ['Amiri', 'Traditional Arabic', 'serif'],
      },
    },
  },
  plugins: [],
}
