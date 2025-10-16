/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#F27C22',
          50: '#FFF2E8',
          100: '#FFE5D2',
          200: '#FFC8A3',
          300: '#FFA96F',
          400: '#FF9149',
          500: '#F27C22',
          600: '#D06114',
          700: '#A44B10',
          800: '#7A370C',
          900: '#5C2A09'
        }
      },
      borderRadius: {
        xl2: '1.25rem'
      }
    },
  },
  plugins: [],
}
