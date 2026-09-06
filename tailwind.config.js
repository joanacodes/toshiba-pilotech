/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./_layouts/**/*.html",
    "./_includes/**/*.html",
    "./*.html",
    "./gammes/**/*.html",
    "./blog/**/*.html",
    "./services/**/*.html",
    "./assets/js/**/*.js",
  ],
  // Classes ajoutées/basculées dynamiquement par assets/js/main.js :
  // Tailwind ne peut pas toujours les détecter, on les garde donc explicitement.
  safelist: [
    'is-open', 'is-visible', 'is-active', 'hidden',
    'border-primary', 'border-gray-200', 'opacity-60', 'opacity-40',
    'translate-x-full', 'overflow-hidden', 'tab-active',
  ],
  theme: { extend: {
    fontFamily: { sans: ['Inter','sans-serif'] },
    colors: { primary: '#284166', 'primary-dark': '#213554', 'primary-light': '#8996AB', secondary: '#000000', dark: '#1A1A1A', light: '#F5F5F5', darker: '#0D0D0D', accent: '#284166', textgray: '#6B7280' },
  } },
  plugins: [],
};
