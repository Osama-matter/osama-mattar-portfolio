/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0A0A0A",
        secondary: "#A3A3A3",
        tertiary: "#151515",
        accent: "#FF6A13",
        "dark-border": "#2A2A2A",
        "black-100": "#151515",
        "black-200": "#151515",
        "white-100": "#F5F5F5",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #1f140d",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg-orange.svg')",
      },
    },
  },
  plugins: [],
};
