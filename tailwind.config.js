/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B',   // Bright coral
        secondary: '#4ECDC4', // Teal
        accent: '#FFE66D',    // Sunny yellow
        background: '#F7FFF7',// Light mint
        dark: '#1A535C',      // Deep teal text
        card: '#FFFFFF',
      },
    },
  },
  plugins: [],
}