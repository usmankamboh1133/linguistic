import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Islamic aesthetic theme
        primary: {
          DEFAULT: "#047857", // emerald-700
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        accent: {
          DEFAULT: "#d97706", // amber-600 (gold)
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
        background: "#fafaf9", // stone-50 (ivory)
        foreground: "#1c1917", // stone-900 (charcoal)
        border: "#e7e5e4",
        input: "#e7e5e4",
        ring: "#047857",
        muted: {
          DEFAULT: "#f5f5f4",
          foreground: "#57534e",
        },
        card: {
          DEFAULT: "#ffffff",
          foreground: "#1c1917",
        },
      },
      fontFamily: {
        // Arabic fonts
        arabic: ["Amiri", "Scheherazade New", "serif"],
        // English fonts
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Larger sizes for Arabic text
        "arabic-sm": "1.125rem",
        "arabic-base": "1.25rem",
        "arabic-lg": "1.5rem",
        "arabic-xl": "1.875rem",
        "arabic-2xl": "2.25rem",
        "arabic-3xl": "3rem",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.25rem",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
