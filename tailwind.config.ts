import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#08080B",
          card: "#0E0E14",
          surface: "#14141E",
        },
        gold: {
          DEFAULT: "#C9A86A",
          light: "#E7CF9B",
          dark: "#987B42",
          glow: "rgba(201, 168, 106, 0.25)",
        },
        edge: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          bright: "rgba(255, 255, 255, 0.18)",
          gold: "rgba(201, 168, 106, 0.35)",
        },
        muted: "#A9A6AE",
        light: "#F5F2EC",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
        arabic: ["var(--font-cairo)", "sans-serif"],
      },
      animation: {
        "drift-slow": "drift 28s ease-in-out infinite alternate",
        "drift-reverse": "drift-rev 34s ease-in-out infinite alternate",
        "marquee": "marquee 40s linear infinite",
        "marquee-reverse": "marquee-rev 40s linear infinite",
        "pulse-gold": "pulseGold 3s ease-in-out infinite",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "100%": { transform: "translate(80px, 60px) scale(1.18)" },
        },
        "drift-rev": {
          "0%": { transform: "translate(0px, 0px) scale(1.15)" },
          "100%": { transform: "translate(-60px, -70px) scale(0.95)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
