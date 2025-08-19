/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a73e8', // A professional blue
          dark: '#155bbd',
          light: '#4d90f0',
        },
        secondary: {
          DEFAULT: '#f0f4f8', // Light gray background
          dark: '#d9e2ec',
        },
        accent: {
          DEFAULT: '#ff6b6b', // A subtle red for highlights
          dark: '#e05a5a',
        },
        text: {
          DEFAULT: '#333333', // Dark text
          light: '#666666', // Lighter text
          white: '#ffffff',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Example font, ensure it's available or use system default
        serif: ['Merriweather', 'serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
          xl: '5rem',
          '2xl': '6rem',
        },
      },
    },
  },
  plugins: [],
}