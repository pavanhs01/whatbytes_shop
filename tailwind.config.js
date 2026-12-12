/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      keyframes: {
        'drawer-in': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'drawer-in': 'drawer-in 250ms ease-out',
        'fade-in': 'fade-in 200ms ease-out',
      },
      colors: {
        brand: {
          DEFAULT: '#2a5ca8',
          dark: '#0f2b5b',
        },
      },
    },
  },
  plugins: [],
};
