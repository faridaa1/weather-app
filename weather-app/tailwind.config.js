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
        darkerblue: '#111A36',
        lighterblue: '#E4F4FF',
        lightblue: '#A1C2DA',
        lightblue2 : '#B2CBDD',
        gray: '#a8a8a82f',
        lightgray: '#adadad63',
        bluegray: '#B2CBDD',
        boxColour: '#f0f9ff',
      },
      fontFamily: {
        'Fredoka': ['Fredoka', 'sans-serif']
      },
      boxShadow: {
        'custom': '0px 0px 60px rgba(0, 0, 0, 0.2)',
        'searchbar': '0px 4px 60px rgba(0, 0, 0, 0.05)',
      },
      fontSize: {
        '5rem' : `4.5rem line-height: 1`
      }
    },
    
  },
  plugins: [],
}