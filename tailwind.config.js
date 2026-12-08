/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-primary": "#1e88e5",
        "brand-secondary": "#00acc1",
        "brand-surface": "#f8fafc",
        "brand-ink": "#1e293b",
        "brand-border": "#e2e8f0",
        "font-family": "century gothic",
      },
    },
  },
  plugins: [],
};
