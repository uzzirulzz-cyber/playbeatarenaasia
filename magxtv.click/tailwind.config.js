/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070F',
        navy: '#0B1020',
        line: 'rgba(255,255,255,0.08)',
        gold: '#F5A623',
        'gold-bright': '#FFC554',
        cream: '#F6EFDD',
        violet: '#8B7CF6',
        cyan: '#4FD8E8',
      },
      fontFamily: {
        sans: ['Sora', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Sora', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.18em',
        luxe: '0.3em',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
