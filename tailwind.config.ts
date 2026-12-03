import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061328',
          900: '#0A1F3F',
          800: '#12305C',
          600: '#1F4A85',
        },
        gold: {
          500: '#E5A11C',
          400: '#F2B83A',
        },
        slate: {
          300: '#C7D2E3',
        },
      },
      keyframes: {
        surgir: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        surgir: 'surgir 0.6s ease-out both',
      },
      fontFamily: {
        sans: ['Montserrat', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
} satisfies Config;
