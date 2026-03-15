/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pastel Rainbow Palette
        primary: '#C6DEF1',      // Sky Blue - Main brand color
        secondary: '#C9E4DE',    // Mint Green - Secondary actions
        accent: '#F2C6DE',       // Pink - Highlights
        cream: '#FAEDCB',        // Soft Yellow - Backgrounds
        lavender: '#DBCDF0',     // Lavender - Admin/Special
        peach: '#F7D9C4',        // Peach - Warm accents
        
        // Darker versions for text and hover states
        'primary-dark': '#8BB4D9',
        'secondary-dark': '#9BCFC4',
        'accent-dark': '#E89BC4',
        'lavender-dark': '#C1A8E0',
        
        // Neutral colors
        background: '#FAFAFA',
        text: '#4A5568',
        'text-light': '#718096',
      }
    },
  },
  plugins: [],
}
