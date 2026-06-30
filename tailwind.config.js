/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#fbf8eb",
          100: "#f6edd0",
          200: "#ecda9d",
          300: "#dfc062",
          400: "#d4af37", // Base Gold
          500: "#c59f2e",
          600: "#a77c22",
          700: "#835b1d",
          800: "#6a491c",
          900: "#583c1b",
          950: "#32200d",
        },
        obsidian: {
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#d1d1d1",
          300: "#b0b0b0",
          400: "#888888",
          500: "#6d6d6d",
          600: "#5d5d5d",
          700: "#4f4f4f",
          800: "#1a1a1a",
          900: "#0f0f0f",
          950: "#070707",
        }
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      animation: {
        'gold-shimmer': 'gold-shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        'gold-shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
