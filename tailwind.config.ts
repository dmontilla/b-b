import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Primary palette – deep navy
        "primary":               "#001839",
        "primary-container":     "#082d5b",
        "on-primary":            "#ffffff",
        "on-primary-container":  "#7996ca",
        "primary-fixed":         "#d6e3ff",
        "primary-fixed-dim":     "#aac7fe",
        "on-primary-fixed":      "#001b3e",
        "on-primary-fixed-variant": "#294776",
        "inverse-primary":       "#aac7fe",

        // Secondary palette – emerald
        "secondary":             "#006c4a",
        "secondary-container":   "#8af8c4",
        "secondary-fixed":       "#8af8c4",
        "secondary-fixed-dim":   "#6ddba9",
        "on-secondary":          "#ffffff",
        "on-secondary-container":"#00734f",
        "on-secondary-fixed":    "#002114",
        "on-secondary-fixed-variant": "#005237",

        // Tertiary
        "tertiary":              "#001936",
        "tertiary-container":    "#002e5a",
        "tertiary-fixed":        "#d4e3ff",
        "tertiary-fixed-dim":    "#a6c8ff",
        "on-tertiary":           "#ffffff",
        "on-tertiary-container": "#6497de",
        "on-tertiary-fixed":     "#001c3a",
        "on-tertiary-fixed-variant": "#004786",

        // Surface
        "surface":               "#f7f9fb",
        "surface-dim":           "#d8dadc",
        "surface-bright":        "#f7f9fb",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f2f4f6",
        "surface-container":     "#eceef0",
        "surface-container-high":"#e6e8ea",
        "surface-container-highest": "#e0e3e5",
        "surface-variant":       "#e0e3e5",
        "surface-tint":          "#425f8f",
        "on-surface":            "#191c1e",
        "on-surface-variant":    "#43474f",
        "inverse-surface":       "#2d3133",
        "inverse-on-surface":    "#eff1f3",

        // Misc
        "background":            "#f7f9fb",
        "on-background":         "#191c1e",
        "outline":               "#747780",
        "outline-variant":       "#c4c6d0",
        "error":                 "#ba1a1a",
        "error-container":       "#ffdad6",
        "on-error":              "#ffffff",
        "on-error-container":    "#93000a",
      },
      fontFamily: {
        headline: ["Space Grotesk", "sans-serif"],
        body:     ["Inter", "sans-serif"],
        label:    ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        sm:      "0.125rem",
        md:      "0.25rem",
        lg:      "0.5rem",
        xl:      "0.75rem",
        "2xl":   "1rem",
        "3xl":   "1.5rem",
        full:    "9999px",
      },
      boxShadow: {
        "ambient": "0 4px 40px 0 rgba(25,28,30,0.06)",
        "float":   "0 8px 40px 0 rgba(25,28,30,0.10)",
        "glow":    "0 0 0 2px #8af8c4",
      },
      backgroundImage: {
        "hero-gradient":    "linear-gradient(135deg, #001839 0%, #082d5b 100%)",
        "kinetic-gradient": "linear-gradient(160deg, #082d5b 0%, #001839 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
