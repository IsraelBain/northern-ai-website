/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          DEFAULT: '#426E6F',
          dark: '#35595A',
        },
        ink: '#1D2F30',
        tan: {
          DEFAULT: '#D8C7A6',
          pale: '#F3EDE1',
        },
        'text-secondary': '#4A5E5F',
        'text-muted': '#6B7F80',
        border: '#C8BFAB',
        'border-light': '#E2DCD0',
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
