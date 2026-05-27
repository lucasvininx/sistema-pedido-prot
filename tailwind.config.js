/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: '#241612',
        tomato: '#8f241e',
        ember: '#c84624',
        saffron: '#f6b544',
        cream: '#fff8ed',
        mist: '#f5f5f4',
      },
      boxShadow: {
        soft: '0 18px 50px rgba(63, 39, 28, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
