/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkblue: '#101935',
        lighterblue: '#E4F4FF',
        lightblue: '#A1C2DA',
      },
      fontFamily: {
        'Fredoka': ['Fredoka', 'sans-serif']
      }
    },
    
  },
  plugins: [],
}