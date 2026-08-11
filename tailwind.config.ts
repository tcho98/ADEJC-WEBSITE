import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: "#123A57",
          dark: "#0A2740",
          mid: "#2E6E9E",
          light: "#6FB1DE",
        },
        orange: {
          DEFAULT: "#E8792E",
          dark: "#C15F1D",
          light: "#F2A65A",
        },
        ink: {
          DEFAULT: "#17242E",
          soft: "#48586A",
        },
        offwhite: "#EEF3F7",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-newsreader)", "serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
