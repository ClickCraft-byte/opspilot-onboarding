/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: "#101A35",
          sidebar: "#111C3A",
        },
        brand: {
          blue: "#3478F6",
          royal: "#2455D6",
          violet: "#7954E8",
          teal: "#12A88A",
          green: "#16A36A",
          amber: "#F2A33A",
          coral: "#EA5B67",
        },
        surface: {
          main: "#F3F6FF",
          card: "#FFFFFF",
          border: "#E5EAF5",
        },
      },
    },
  },
  plugins: [],
};
