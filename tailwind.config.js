/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#09090B',
        accent: {
          DEFAULT: '#B8955A',
          hover: '#C8A56A',
        },
        muted: '#71717A',
        subtle: '#A1A1AA',
      },
      ringOffsetColor: {
        bg: '#09090B',
      },
    },
  },
  plugins: [],
}
