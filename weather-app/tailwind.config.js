/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkblue: '#101935'
      },
      fontFamily: {
        'Fredoka': ['Fredoka', 'sans-serif']
      }
    },
    
  },
  plugins: [],
}