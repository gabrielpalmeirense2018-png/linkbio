/** Tokens do Design System da Ceci Maquiagem. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#A00117', dark: '#8A0014' },
        gold: '#C9A227',
        cream: '#FFFAF8',
        rose: '#FBEEEE',
        whatsapp: { light: '#25D366', dark: '#128C7E' },
        ink: { DEFAULT: '#301A1E', soft: '#695458' },
        line: '#EAD8D9',
        wine: '#350810',
        orange: '#E87524',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      maxWidth: { container: '1200px' },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(138, 0, 20, 0.18)',
        bar: '0 -6px 20px -8px rgba(48, 26, 30, 0.18)',
      },
    },
  },
  plugins: [],
};
