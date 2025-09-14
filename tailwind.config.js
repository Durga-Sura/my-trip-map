/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",  // Tailwind scans these files for class names
  ],
  theme: {
    extend: {
      colors: {
        // You can define custom colors here if needed
        primary: '#3498db',
      },
    },
  },
  plugins: [],
}
