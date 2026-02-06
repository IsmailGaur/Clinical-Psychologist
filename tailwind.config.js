/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary: Sage Green - calm, grounded, natural
        primary: {
          50: '#f4f7f5',
          100: '#e5ede7',
          200: '#ccddd1',
          300: '#a8c4b1',
          400: '#7da48c',
          500: '#5a8469',
          600: '#496a56',
          700: '#3c5647',
          800: '#33463b',
          900: '#2b3a32',
        },
        // Secondary: Warm Sand - welcoming, earthy
        secondary: {
          50: '#faf8f5',
          100: '#f3eee6',
          200: '#e6dac9',
          300: '#d5c1a5',
          400: '#c4a77f',
          500: '#b18f63',
          600: '#9d7a54',
          700: '#836347',
          800: '#6c533e',
          900: '#5a4635',
        },
        // Accent: Soft Terracotta - warmth, hope
        accent: {
          50: '#fdf5f3',
          100: '#fbe8e3',
          200: '#f7d4cc',
          300: '#f0b6a8',
          400: '#e68d76',
          500: '#d8694d',
          600: '#c14f33',
          700: '#a13f28',
          800: '#853725',
          900: '#6f3224',
        },
        // Neutrals
        cream: '#FAF8F5',
        sand: '#F5F3F0',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-crimson)'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
}
