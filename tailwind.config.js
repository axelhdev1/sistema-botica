/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#0055FF",
        "secondary": "#3B82F6",
        "accent-green": "#10B981",
        "accent-red": "#EF4444",
        "accent-orange": "#F59E0B",
        "background-light": "#F3F4F6",
        "background-dark": "#0f0f23",
        "surface": "#FFFFFF",
        "border-color": "#E5E7EB",
        "text-main": "#111827",
        "text-secondary": "#6B7280"
      },
      fontFamily: {
        "display": ["Manrope", "sans-serif"]
      },
      boxShadow: {
        'soft': '0 2px 8px -2px rgba(0, 0, 0, 0.05), 0 1px 4px -1px rgba(0, 0, 0, 0.03)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
