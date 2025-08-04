/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B35",
        secondary: "#14213D",
        background: "#F7F8FA",
        neutral: {
          DEFAULT: "#E5E5E5",
          mid: "#A1A1A1",
          dark: "#333"
        }
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
        nunito: ["Nunito Sans", "sans-serif"]
      }
    }
  },
  plugins: []
}
