/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-olive': '#5A6B2F',
        'cream': '#F7F7F2',
        'lime-green': '#D9E927',
        'dark-ink': '#1A1A1A',
        'alert-red': '#B91C1C',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
