/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Tahoma", "Arial", "sans-serif"],
      },
      colors: {
        ink: "#123154",
        steel: "#5b677a",
        mist: "#f4f7fb",
        success: "#15803d",
      },
      boxShadow: {
        soft: "0 10px 28px rgba(18, 49, 84, 0.08)",
      },
    },
  },
  plugins: [],
};
