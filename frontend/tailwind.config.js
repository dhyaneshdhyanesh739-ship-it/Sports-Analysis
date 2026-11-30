/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070b14',
          900: '#0b1324',
          800: '#111e38',
          700: '#1b2d52',
        },
        sports: {
          accent: '#06b6d4',      // Cyan accent
          secondary: '#3b82f6',   // Electric blue
          success: '#10b981',     // Green
          warning: '#f59e0b',     // Amber
          danger: '#ef4444',      // Red
        }
      }
    },
  },
  plugins: [],
}
