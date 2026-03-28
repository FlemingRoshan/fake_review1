/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{tsx,ts,jsx,js}", "./lib/**/*.{tsx,ts,jsx,js}", "./contents/**/*.{tsx,ts,jsx,js}", "./components/**/*.{tsx,ts,jsx,js}"],
  theme: {
    extend: {
      colors: {
        trust: {
          genuine: "#00ff88",
          suspicious: "#ff3366",
          cyan: "#00d4ff",
          amber: "#ffaa00",
          dark: "#0f0f13",
        },
      },
    },
  },
  plugins: [],
}
