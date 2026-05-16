/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8eef5',
          100: '#c5d4e6',
          200: '#9fb8d5',
          300: '#789cc4',
          400: '#5a87b8',
          500: '#3c72ac',
          600: '#2d5f96',
          700: '#1e3a5f',
          800: '#162d4a',
          900: '#0e1f35',
        },
        gold: {
          50: '#fdf8ec',
          100: '#f9edcc',
          200: '#f4e0a9',
          300: '#efd386',
          400: '#e8c46a',
          500: '#c9a84c',
          600: '#b8943a',
          700: '#9a7a2a',
          800: '#7c611c',
          900: '#5e4910',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
};
