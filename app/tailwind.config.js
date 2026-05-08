/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'app-bg': 'rgb(var(--app-bg) / <alpha-value>)',
        'app-surface': 'rgb(var(--app-surface) / <alpha-value>)',
        'app-border': 'rgb(var(--app-border) / <alpha-value>)',
        'app-text': 'rgb(var(--app-text) / <alpha-value>)',
        'app-muted': 'rgb(var(--app-muted) / <alpha-value>)',
        'app-accent': 'rgb(var(--app-accent) / <alpha-value>)',
      },
      boxShadow: {
        card: '0 12px 24px -16px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
}
