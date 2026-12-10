import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00b4d8",
        secondary: "#80c05e",
        softbg: "#F8FAFC",
        herobg: "#9ab1c2",
        surface: "#FFFFFF",
        textdark: "#334155",
        textlight: "#64748B",
        menutext: "#71717a",
      },
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
