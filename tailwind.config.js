/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'putaride-primary': '#96001E',
        'putaride-dark': '#6d000f',
        'putaride-light': '#c70028',
      }
    },
  },
  plugins: [],
}
