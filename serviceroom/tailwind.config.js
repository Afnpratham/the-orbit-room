/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0f1d35",
          mid: "#1a2d4e",
          deep: "#243d5c",
          dark: "#0a1525",
        },
        silver: {
          DEFAULT: "#b8c4d0",
          light: "#d4dde6",
        },
        orbit: {
          white: "#f8f9fb",
          "off-white": "#f0f2f5",
          muted: "#5a6a7e",
          border: "rgba(15, 29, 53, 0.08)",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(52px, 7vw, 96px)", { lineHeight: "1.02" }],
        "display-lg": ["clamp(44px, 6vw, 84px)", { lineHeight: "1.04" }],
        "display-md": ["clamp(36px, 4vw, 56px)", { lineHeight: "1.1" }],
        "display-sm": ["clamp(32px, 3.5vw, 52px)", { lineHeight: "1.08" }],
      },
      letterSpacing: {
        wide: "0.1em",
        wider: "0.2em",
        widest: "0.35em",
        ultra: "0.4em",
      },
      transitionTimingFunction: {
        orbit: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
