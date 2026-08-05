/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F14",
        surface: "#111820",
        "surface-alt": "#161F29",
        border: "#212B36",
        ink: "#E7EDF3",
        muted: "#8E9BA8",
        signal: "#2DD4BF",
        "signal-dim": "#164E48",
        coral: "#FF6B4A",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #1a2430 1px, transparent 1px), linear-gradient(to bottom, #1a2430 1px, transparent 1px)",
      },
      keyframes: {
        dash: {
          to: { strokeDashoffset: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        dash: "dash 2.4s ease-out forwards",
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};