/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2487FE',
          dark: '#1d6ed1'
        }
      },
      borderRadius: {
        xl: '12px'
      },
      boxShadow: {
        brand: '0 8px 24px rgba(36,135,254,0.3)'
      }
    }
  },
  plugins: []
};
