import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          50: "#FAF9F6",
          100: "#F3F2EE",
          200: "#E8E6DF",
        },
        ink: {
          950: "#0B0D12",
          900: "#111318",
          700: "#3F4451",
          500: "#5C6370",
          400: "#78808E",
        },
        rule: {
          200: "#E4E3DD",
          300: "#CECCC4",
        },
        studio: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          600: "#2563EB",
          700: "#1D4ED8",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        serif: ["'Newsreader'", "Georgia", "serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(17, 19, 24, 0.04), 0 8px 24px -8px rgba(17, 19, 24, 0.06)",
        "editorial-hover": "0 4px 12px rgba(17, 19, 24, 0.06), 0 18px 36px -12px rgba(17, 19, 24, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
