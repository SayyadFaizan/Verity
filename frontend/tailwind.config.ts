import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        mist: "#E2E8F0",
        canvas: "#F8FAFC",
        brand: "#0F766E",
        brandDark: "#115E59",
        alert: "#B91C1C",
        warn: "#B45309",
      },
      boxShadow: {
        panel: "0 20px 45px rgba(15, 23, 42, 0.10)",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at top, rgba(15,118,110,0.14), transparent 40%)",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
