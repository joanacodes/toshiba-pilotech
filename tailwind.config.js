/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./_layouts/**/*.html","./_includes/**/*.html","./*.html","./gammes/**/*.html","./blog/**/*.html"],
  theme: { extend: {
    fontFamily: { sans: ['Inter','sans-serif'] },
    colors: { primary: '#284166', 'primary-dark': '#213554', 'primary-light': '#8996AB', secondary: '#000000', dark: '#1A1A1A', light: '#F5F5F5', darker: '#0D0D0D', accent: '#284166', textgray: '#6B7280' },
  } },
  plugins: [],
};
