/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#080d19",
        panel: "#101a2c",
        accent: "#7c8cff"
      },
      boxShadow: {
        glow: "0 0 60px rgba(99,102,241,.18)"
      }
    }
  },
  plugins: []
};
