/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        brandBlue: '#1e3a8a', // From your OptiRev logo
        brandTeal: '#14b8a6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // As per your UI guidelines
      },
    },
  },
  plugins: [],
}