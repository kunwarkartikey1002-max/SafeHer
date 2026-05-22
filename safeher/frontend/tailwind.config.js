/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#E11D48', // Vibrant Rose/Red for SOS
        primaryHover: '#BE123C',
        secondary: '#4F46E5', // Indigo
        secondaryHover: '#4338CA',
        success: '#10B981',
        warning: '#F59E0B',
        dark: {
          bg: '#0B0F19', // Deep nearly black background
          card: '#1E293B',
          border: '#334155',
        },
        light: {
          bg: '#F8FAFC', // Off white
          card: '#FFFFFF',
          border: '#E2E8F0',
        }
      }
    },
  },
  plugins: [],
}
