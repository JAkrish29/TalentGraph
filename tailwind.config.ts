import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1020",
        panel: "#121826",
        accent: "#7C3AED",
        teal: "#14B8A6",
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 44px rgba(124, 58, 237, 0.28)",
        teal: "0 0 38px rgba(20, 184, 166, 0.2)"
      }
    }
  },
  plugins: []
};

export default config;
