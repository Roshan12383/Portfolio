/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#080A0F',
        surface: '#0F1219',
        elevated: '#141923',
        accent: {
          DEFAULT: '#34D399',
          strong: '#2DD4BF',
          soft: '#6EE7B7',
        },
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 36px -10px rgba(45, 212, 191, 0.22)',
        'glow-sm': '0 0 22px -8px rgba(45, 212, 191, 0.2)',
      },
    },
  },
  plugins: [],
};
