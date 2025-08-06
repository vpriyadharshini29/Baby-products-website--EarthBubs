/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // Make sure all components are scanned
  theme: {
    extend: {
      colors: {
        primary: '#00B4D8',
        secondary: '#B0E4F4',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
