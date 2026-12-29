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
        ink: '#161616',
        panel: '#F5F5F5',
        'text-secondary': '#3D3D3D',
        'text-muted': '#666666',
        border: '#B5B5B5',
        'border-light': '#DCDCDC',
      },
      fontFamily: {
        head: ['"Archivo Black"', 'Arial Black', 'sans-serif'],
        sans: ['Archivo', 'Arial', 'sans-serif'],
        typed: ['"Courier New"', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
}
