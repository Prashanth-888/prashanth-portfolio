/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "system-ui", "Avenir", "Helvetica", "Arial", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#f2f5ff",
          100: "#e6ebff",
          200: "#c0caff",
          300: "#9baaff",
          400: "#7589ff",
          500: "#4f69ff",
          600: "#3f54cc",
          700: "#2f3f99",
          800: "#203a7a",
          900: "#162a59"
        }
      },
      backgroundImage: {
        'hero-gradient': "radial-gradient(1200px 600px at 10% 10%, rgba(99,102,241,.35), transparent 60%), radial-gradient(1000px 500px at 90% 20%, rgba(244,114,182,.25), transparent 60%), radial-gradient(800px 400px at 30% 90%, rgba(34,197,94,.25), transparent 60%)"
      },
      boxShadow: {
        'glow': '0 0 30px rgba(99,102,241,0.35)'
      }
    },
  },
  plugins: [],
}
