/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // 👈 Necesario para que funcione el toggle
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
