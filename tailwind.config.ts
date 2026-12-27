import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          100: "#8065F5", // Lighter violet / hover
          DEFAULT: "#5438C8", // Primary violet
        },
        red: "#FF7474",
        error: "#FF626F",
        green: "#3DD9B3",
        blue: "#56B8FF",
        pink: "#C58AFF",
        orange: "#F9AB72",

        light: {
          100: "#A4AEC9", // Secondary text
          200: "#7785A6", // Muted text
          300: "#34415F", // Borders
          400: "#151E38", // Main content background
        },

        dark: {
          100: "#10172F", // Main application background
          200: "#F0F0FF", // Primary text
        },

        surface: {
          DEFAULT: "#202B49", // Cards and panels
          elevated: "#283454", // Elevated surfaces
          input: "#1C2743", // Search and input backgrounds
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)"],
      },
      boxShadow: {
        "drop-1": "0px 10px 30px 0px rgba(0, 0, 0, 0.20)",
        "drop-2": "0 8px 30px 0 rgba(84, 56, 200, 0.30)",
        "drop-3": "0 8px 30px 0 rgba(0, 0, 0, 0.20)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
      },
      animation: {
        "caret-blink": "caret-blink 1.25s ease-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
