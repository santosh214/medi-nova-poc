import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#173b3b",
        muted: "#6d8280",
        teal: {
          50: "#eff9f7",
          100: "#d9f0ec",
          500: "#35a995",
          600: "#218c7b",
          700: "#176c60",
        },
        coral: "#ed806a",
      },
      boxShadow: {
        soft: "0 18px 55px rgba(27, 73, 69, 0.09)",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
