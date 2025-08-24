import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'gradient-blue': '#4A90E2',
        'gradient-orange': '#E0921D',
        'blur-brown': '#663300',
      },
      animation: {
        'pulse-delayed-1': 'pulse 3s ease-in-out infinite 0.5s',
        'pulse-delayed-2': 'pulse 3s ease-in-out infinite 1s',
        'pulse-delayed-3': 'pulse 3s ease-in-out infinite 1.5s',
        'pulse-delayed-4': 'pulse 3s ease-in-out infinite 2s',
      },
    },
  },
  plugins: [],
} satisfies Config;
