import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: "#F5F0E8",
          warm: "#EFE8DC",
          deep: "#E6DDD0",
        },
        burgundy: {
          DEFAULT: "#76283B",
          dark: "#5D1D2C",
          soft: "rgba(118, 40, 59, 0.12)",
          subtle: "rgba(118, 40, 59, 0.06)",
        },
        /** Bordeaux profond du disque central du hero (#8B0014). */
        wine: "#8B0014",
        rose: {
          botanical: "#D9A8B0",
          mist: "rgba(217, 168, 176, 0.25)",
        },
        ink: {
          DEFAULT: "#2A191D",
          muted: "#5A4449",
          light: "#7C6469",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        editorial: ["var(--font-source-serif)", "Source Serif 4", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        didone: ["var(--font-bodoni)", "Bodoni Moda", "Georgia", "serif"],
      },
      letterSpacing: {
        editorial: "0.14em",
        atelier: "0.22em",
      },
      borderColor: {
        atelier: "rgba(118, 40, 59, 0.12)",
        "atelier-strong": "rgba(118, 40, 59, 0.28)",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "ivory-pulse": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.95" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        ticker: "ticker 36s linear infinite",
        "ivory-pulse": "ivory-pulse 1.8s ease-in-out infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
