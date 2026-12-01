import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Oswald", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        laranja: "#FF6A00",
        laranjaLight: "#FF8C33",
        laranjaDark: "#CC5500",
        fundo: "#0A0A0A",
        fundoCard: "#1A1A1A",
        fundoHover: "#252525",
      },
    },
  },
  plugins: [],
} satisfies Config;