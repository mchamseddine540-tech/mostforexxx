import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        card: "hsl(var(--card))",
        muted: "hsl(var(--muted))",
        gold: {
          300: "#f8dc8a",
          400: "#eec760",
          500: "#d6a83c"
        },
        electric: {
          400: "#35c7ff",
          500: "#139cff",
          600: "#0072f5"
        }
      },
      boxShadow: {
        glow: "0 0 70px rgba(19, 156, 255, 0.28)",
        gold: "0 0 55px rgba(238, 199, 96, 0.18)"
      },
      backgroundImage: {
        "radial-blue": "radial-gradient(circle at 50% 0%, rgba(19,156,255,.26), transparent 35%)",
        "premium-line": "linear-gradient(135deg, rgba(238,199,96,.95), rgba(53,199,255,.95))"
      }
    }
  },
  plugins: []
};

export default config;
