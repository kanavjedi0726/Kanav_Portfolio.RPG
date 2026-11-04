/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rpg: {
          dark: '#14141d',
          panel: '#1f1e2c',
          panelBorder: '#4a4458',
          wood: '#5c3c26',
          woodLight: '#8a5c3b',
          parchment: '#f7edd0',
          parchmentDark: '#e3d2ab',
          gold: '#fbb938',
          goldLight: '#ffe17d',
          goldDark: '#b87c14',
          leaf: '#4a8241',
          leafDark: '#2d5427',
          sky: '#4e709a',
          water: '#3d7296',
          waterLight: '#65a5d1',
          crimson: '#9e3434',
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        display: ['"VT323"', 'monospace'],
        retro: ['"Silkscreen"', 'monospace'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(0, 0, 0, 0.4)',
        'pixel-sm': '2px 2px 0px 0px rgba(0, 0, 0, 0.35)',
        'pixel-lg': '6px 6px 0px 0px rgba(0, 0, 0, 0.5)',
        'pixel-gold': '0 0 0 2px #b87c14, 4px 4px 0px 0px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
