/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          50: '#f3f5f9',
          100: '#e4e8f1',
          200: '#c3cbdd',
          400: '#7486a8',
          500: '#4a5a7d',
          600: '#2f3d5c',
          700: '#1f2a47',
          800: '#172038',
          900: '#0f172a',
        },
        brand: {
          50: '#eef4ff',
          100: '#d9e5ff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16, 24, 40, 0.04), 0 1px 3px rgba(16, 24, 40, 0.06)',
        card: '0 4px 20px rgba(13, 18, 32, 0.06)',
        cardLg: '0 20px 60px rgba(13, 18, 32, 0.10)',
      },
    },
  },
  plugins: [],
};
