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
        royal: {
          DEFAULT: "#4B2A6B",
          deep: "#2E1846",
          dark: "#2E1846",
          muted: "#5E387E",
          soft: "#6F4693",
        },
        plum: "#2E1846",
        gold: {
          DEFAULT: "#C9A227",
          light: "#DDB93F",
          pale: "#F5EBD0",
          dark: "#8A6A1F",
          text: "#8A6A1F",
        },
        ivory: {
          DEFAULT: "#FAF7F2",
          warm: "#F4EFE6",
          card: "#FFFFFF",
        },
        lavender: {
          DEFAULT: "#EEE8F4",
          soft: "#F5F1F9",
          border: "#E4DCEC",
          mid: "#DED2E8",
          grey: "#CFC7DA",
        },
        charcoal: {
          DEFAULT: "#2B2B2B",
          muted: "#3F3A45",
          subtle: "#5A5460",
        },
        danger: "#B3261E",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond Variable'", "'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Source Sans 3 Variable'", "'Source Sans 3'", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      boxShadow: {
        card: "none",
        "card-hover": "none",
        gold: "none",
      },
      borderRadius: {
        card: "16px",
        band: "24px",
      },
      maxWidth: {
        container: "79rem",
      },
    },
  },
  plugins: [],
};

export default config;
