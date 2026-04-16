import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#0a0f1e",
          900: "#1a2035"
        },
        accent: {
          blue: "#6366f1",
          purple: "#8b5cf6",
          teal: "#06b6d4"
        }
      },
      boxShadow: {
        glass: "0 10px 35px rgba(0,0,0,0.45)",
        glow: "0 0 0 1px rgba(255,255,255,0.10), 0 20px 60px rgba(99, 102, 241, 0.18)"
      }
    }
  },
  plugins: []
} satisfies Config;

