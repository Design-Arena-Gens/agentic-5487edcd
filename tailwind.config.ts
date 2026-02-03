import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81"
        },
        accent: {
          400: "#f97316",
          500: "#ea580c"
        }
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "var(--font-sans)", "sans-serif"],
        sans: ["'Inter'", "var(--font-sans)", "sans-serif"]
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at center, rgba(99, 102, 241, 0.25), transparent 60%)",
        "glow-primary":
          "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent 70%)"
      }
    }
  },
  plugins: []
};

export default config;
