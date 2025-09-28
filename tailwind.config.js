/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],   // ✅ fixed typo
        cursive: ["Pacifico", "cursive"],
      },
      colors: {   // ✅ fixed "color" → "colors"
        primary: "#854d3d",
        secondary: "#4a1e1b",
        brandDark: "#270c03",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",   // ✅ fixed default → DEFAULT
          sm: "2rem",
        },
      },
    },
  },
  plugins: [],
}
