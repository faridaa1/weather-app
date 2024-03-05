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
        lightblue2 : '#B2CBDD',
        gray: '#a8a8a82f',
        lightgray: '#adadad63'
      },
      fontFamily: {
        'Fredoka': ['Fredoka', 'sans-serif']
      },
      boxShadow: {
        'custom': '0px 0px 60px rgba(0, 0, 0, 0.2)',
      }
    },
    
  },
  plugins: [],
}