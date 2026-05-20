import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#01261f",
        background: "#faf9f7",
        secondary: "#4a654f",

        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f4f4f2",
        "surface-container-high": "#e8e8e6",

        "on-primary": "#ffffff",
        "on-background": "#1a1c1b",
        "on-surface-variant": "#414846",

        "primary-fixed": "#c5eadf",
        "secondary-fixed": "#cceacf",
      },

      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-playfair)"],
      },

      maxWidth: {
        container: "1280px",
      },
    },
  },

  plugins: [],
}

export default config