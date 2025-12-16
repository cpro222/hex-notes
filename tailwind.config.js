/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0F0F0F",
        sidebar: "#181818",
        border: "#2A2A2A",
        accent: "#2d2d2d",
        text: "#E0E0E0",
        muted: "#858585",
      },
      fontFamily: {
        mono: ["Menlo", "Monaco", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
}
