/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF5B00',
          orangeDark: '#E05000',
          charcoal: '#1E2229',
          darker: '#16191E',
          yellow: '#FFC107',
          lightGray: '#F8F9FA'
        }
      }
    }
  },
  plugins: [],
}
