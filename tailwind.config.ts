import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1F3A",
          soft: "#1B2D4F",
          muted: "#5A6A85",
        },
        blutic: {
          DEFAULT: "#1E6CE8",
          deep: "#0F4FBE",
          light: "#7AB0FF",
          glow: "#A8CBFF",
        },
        mist: "#F4F8FF",
        paper: "#FBFCFE",
        amber: "#F5A524",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter2: "-0.03em",
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.22, 1, 0.36, 1)",
        swift: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      animation: {
        "fade-in": "fadeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "rise": "rise 1s cubic-bezier(0.22, 1, 0.36, 1) both",
        "shimmer": "shimmer 8s linear infinite",
        "float": "float 12s ease-in-out infinite",
        "blink": "blink 1s steps(2) infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { transform: "translate3d(0,0,0) rotate(0deg)" },
          "50%": { transform: "translate3d(-4%,-2%,0) rotate(1deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-12px) translateX(6px)" },
        },
        blink: { "50%": { opacity: "0" } },
      },
    },
  },
  plugins: [],
};

export default config;
