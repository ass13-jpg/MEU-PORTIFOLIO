/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // --- tema escuro (Hero, dividers, Footer) ---
        bg: "#0B0F14",
        surface: "#111820",
        "surface-alt": "#161F29",
        border: "#212B36",
        ink: "#E7EDF3",
        muted: "#8E9BA8",
        signal: "#2DD4BF",
        "signal-dim": "#164E48",
        coral: "#FF6B4A",

        // --- tema claro (seções de leitura: Bio, Projetos, Trajetória) ---
        paper: "#F6F7F9",
        "paper-alt": "#ECEFF3",
        "paper-border": "#DCE1E7",
        "paper-ink": "#10161D",
        "paper-muted": "#5B6572",

        // --- acentos vibrantes por projeto ---
        "proj-blue": "#2E6FE0",
        "proj-violet": "#7C5CFC",
        "proj-coral": "#FF6B4A",
        "proj-dark": "#1F2937",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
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
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};