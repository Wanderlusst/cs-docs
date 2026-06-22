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
        primary: "#202124",
        accent: "#E8EAED",
        secondary: "#9AA0A6",
        success: "#81C995",
        warning: "#FDD663",
        surface: "#303134",
        border: "#3C4043",
        "text-primary": "#E8EAED",
        "text-secondary": "#9AA0A6",
        keep: {
          bg: "#202124",
          card: "#303134",
          "card-hover": "#3C4043",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-manrope)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      spacing: {
        "unit-1": "8px",
        "unit-2": "16px",
        "unit-3": "24px",
        "unit-4": "32px",
        "unit-5": "48px",
        "unit-6": "64px",
      },
      boxShadow: {
        header: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 200ms ease-out",
        "slide-in": "slideIn 300ms ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(4px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
            color: "#9AA0A6",
            "--tw-prose-headings": "#E8EAED",
            "--tw-prose-links": "#E8EAED",
            "--tw-prose-bold": "#E8EAED",
            "--tw-prose-code": "#E8EAED",
            "--tw-prose-pre-bg": "#202124",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
