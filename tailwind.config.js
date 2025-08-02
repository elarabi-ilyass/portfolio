/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs': '500px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        // Your custom Syne font
        syne: ['Syne', 'sans-serif'],
        
        // Helvetica system font stack (works on macOS, falls back to Arial/sans-serif)
        helvetica: [
          'Helvetica Neue', 
          'Helvetica', 
          'Arial', 
          'sans-serif'
        ],
        
        // Optional: Override Tailwind's default 'sans' stack to include Helvetica
        sans: [
          'Helvetica Neue', 
          'Helvetica', 
          'Arial', 
          'sans-serif'
        ],
      },
    },
  },
  plugins: [],
}