/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0F2A24",
          light: "#173A31",
          dark: "#091C17",
        },
        cream: {
          DEFAULT: "#F7F4EF",
          dark: "#EFEAE0",
        },
        gold: {
          DEFAULT: "#C6A46C",
          light: "#E4CFA0",
          dark: "#9C7E4F",
        },
        ink: "#1A1A18",
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
    },
  },
  plugins: [],
};
