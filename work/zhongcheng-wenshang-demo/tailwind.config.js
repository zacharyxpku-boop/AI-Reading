/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Aptos", "Microsoft YaHei UI", "Microsoft YaHei", "sans-serif"],
        serif: ["Georgia", "SimSun", "serif"],
      },
      zIndex: {
        base: "0",
        nav: "10",
        overlay: "20",
      },
    },
  },
  plugins: [],
};
