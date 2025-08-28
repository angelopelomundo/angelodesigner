/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lato', 'Tahoma', 'sans-serif'],
      },
      borderRadius: {
        "extra-large": "28px", // para usar rounded-[var(--shape-corner-extra-large)] ou rounded-extra-large
      },
      colors: {
        "background-default": "var(--color-background-default-default)",
        "text-default": "var(--color-text-default-default)",
      },
      spacing: {
        "1200": "48px",
        "1600": "64px",
        "600": "24px",
      },
    },
  },
  plugins: [],
};
