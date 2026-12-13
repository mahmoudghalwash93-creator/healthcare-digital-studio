import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0B1B18", soft: "#122C26", muted: "#41544E" },
        bone: { DEFAULT: "#F7F4EF", deep: "#EFE9DF" },
        jade: { DEFAULT: "#1E6F5C", light: "#2E8B74", dark: "#12483A" },
        brass: { DEFAULT: "#B98B4C", light: "#E0C79B" },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "Noto Kufi Arabic", "Segoe UI", "Tahoma", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.04em" },
      maxWidth: { prose: "66ch" },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: { float: "float 9s ease-in-out infinite" },
    },
  },
  plugins: [],
};

export default config;
