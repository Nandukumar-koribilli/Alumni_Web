/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0b2341',
          blue: '#143865',
          light: '#235789',
          gold: '#c99738',
          goldLight: '#f5b74c',
          bg: '#f8fafc',
          surface: '#ffffff',
          darkSurface: '#07172b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      }
    },
  },
  plugins: [],
}
