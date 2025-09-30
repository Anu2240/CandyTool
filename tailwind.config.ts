/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}', // App Router ke liye
    './components/**/*.{js,ts,jsx,tsx}', // Components folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};