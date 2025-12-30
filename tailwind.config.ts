import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1b998b",
          dark: "#136d63",
          light: "#9ff4df"
        }
      }
    }
  },
  plugins: []
};

export default config;
