/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: '#211714',
        tomato: '#9b2d20',
        ember: '#d94f28',
        saffron: '#f1b84a',
        cream: '#fff8ef',
        mist: '#f7f4ef',
      },
      boxShadow: {
        soft: '0 18px 44px rgba(42, 28, 20, 0.08)',
        panel: '0 1px 2px rgba(42, 28, 20, 0.05), 0 12px 28px rgba(42, 28, 20, 0.06)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
