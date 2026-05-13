import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        // Theme-aware semantic colors (CSS variables)
        background: "var(--canvas1)",
        surface: "var(--canvas2)",
        "surface-2": "var(--canvas3)",
        "surface-3": "var(--canvas4)",
        "text-primary": "var(--fg1)",
        "text-secondary": "var(--fg2)",
        "text-muted": "var(--fg3)",
        "text-subtle": "var(--fg4)",
        "text-xsubtle": "var(--fg5)",
        "border-subtle": "var(--stroke1)",
        "border-default": "var(--stroke2)",
        "border-strong": "var(--stroke3)",
        "overlay-1": "var(--overlay1)",
        "overlay-2": "var(--overlay2)",
        "overlay-3": "var(--overlay3)",
        // Static accent colors
        "accent-blue": "#3B82F6",
        "accent-purple": "#8B5CF6",
        "accent-teal": "#14B8A6",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
        "gradient-brand-soft":
          "linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(139,92,246,0.15) 100%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-30px) rotate(5deg)" },
          "66%": { transform: "translateY(-15px) rotate(-3deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.7" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
      },
      boxShadow: {
        "glow-blue": "0 0 40px rgba(59,130,246,0.2)",
        "glow-sm": "0 0 20px rgba(59,130,246,0.15)",
        card: "0 0 0 1px var(--stroke1), 0 4px 20px rgba(0,0,0,0.2)",
        "card-hover":
          "0 0 0 1px rgba(59,130,246,0.2), 0 8px 40px rgba(0,0,0,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
