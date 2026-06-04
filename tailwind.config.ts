import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#080a0f",
        panel: "#11141b",
        line: "#262b36",
        mint: "#8df5c8",
        paper: "#f5f2ea"
      }
    }
  },
  plugins: []
};

export default config;
