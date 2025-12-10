/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable dark mode with 'class' strategy
  theme: {
    extend: {
      colors: {
        ink: {
          bg: '#faf9f6', // Isabelline (Off-white, cleaner)
          black: '#1a1a1a', // Deep Charcoal
          red: '#e63946', // Vibrant Vermilion
          blue: '#457b9d', // Steel Blue
          gray: '#e5e5e5', // Light Gray for borders

          // Dark Mode specific palette extensions (optional, can just reuse logic)
          dark: {
            bg: '#1a1a1a',
            surface: '#2a2a2a',
            text: '#faf9f6',
            border: '#ffffff1a', // 10% white
          }
        }
      },
      fontFamily: {
        calligraphy: ['"Ma Shan Zheng"', 'cursive'],
        sans: ['Inter', 'system-ui', 'sans-serif'], // Modern Sans-Serif
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'medium': '0 10px 25px -5px rgba(0, 0, 0, 0.08)',
        'soft-dark': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
