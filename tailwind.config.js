/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'neo': '0 20px 50px rgba(8, 112, 184, 0.1)',
        'neo-hover': '0 20px 50px rgba(8, 112, 184, 0.3)',
        'surface': '0 10px 40px -15px rgba(0, 0, 0, 0.05)',
        'surface-hover': '0 40px 80px -20px rgba(0, 0, 0, 0.1)',
        'glass': '0 10px 30px rgba(0, 0, 0, 0.02)',
        'detail': '0 40px 80px rgba(0, 0, 0, 0.15)',
        'card-reg': '0 40px 100px -20px rgba(0, 0, 0, 0.15)',
        '3xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
      },
      dropShadow: {
        'detail': '0 40px 80px rgba(0, 0, 0, 0.15)',
        'neo': '0 20px 50px rgba(8, 112, 184, 0.1)',
        'glow': '0 0 20px rgba(14, 165, 233, 0.3)',
      }
    },
  },
  plugins: [],
}
