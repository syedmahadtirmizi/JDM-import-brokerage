import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14181F",
        steel: "#1B222C",
        steel2: "#252E3B",
        paper: "#F5F6F7",
        paper2: "#EBEDEF",
        line: "#D8DBE0",
        lineDark: "#323C4A",
        signal: "#C6402B",
        signalDark: "#9E3121",
        amber: "#C98A2C",
        verified: "#3F7A5C",
        muted: "#5C6572",
      },
      fontFamily: {
        head: ["var(--font-barlow)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sm: "2px",
        md: "3px",
        lg: "4px",
      },
      letterSpacing: {
        wide2: "0.08em",
        wide3: "0.14em",
      },
    },
  },
  plugins: [],
};
export default config;
