import type { Config } from "tailwindcss";

/**
 * Dark-blue theme tokens (see project.md §4).
 * Adjust these centrally when real branding arrives — components reference
 * the semantic names (background/surface/accent/etc.), not raw hex values.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base / page background — deep navy
        background: {
          DEFAULT: "#0B1220",
          alt: "#0F172A",
        },
        // Cards / raised surfaces — slightly lighter navy/slate
        surface: {
          DEFAULT: "#111C33",
          alt: "#1E293B",
        },
        // Accent — brighter blue for CTAs, links, active states
        accent: {
          DEFAULT: "#3B82F6",
          hover: "#60A5FA",
          soft: "#1D4ED8",
        },
        // Text tokens
        content: {
          DEFAULT: "#E2E8F0", // near-white primary
          muted: "#94A3B8", // muted blue-gray secondary
          faint: "#64748B",
        },
        border: {
          DEFAULT: "#243049",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out both",
        "slide-up": "slide-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
