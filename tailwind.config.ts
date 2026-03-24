import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#060816',
        surface: '#0d1328',
        accent: '#7c5cff',
        accentSoft: '#24d3ee',
        text: '#f6f7fb',
        muted: '#a5aec7',
        line: 'rgba(255,255,255,0.09)',
      },
      boxShadow: {
        glow: '0 18px 60px rgba(124, 92, 255, 0.25)',
        card: '0 16px 40px rgba(7, 11, 26, 0.35)',
      },
      backgroundImage: {
        hero: 'radial-gradient(circle at top, rgba(124,92,255,0.28), transparent 32%), radial-gradient(circle at 80% 20%, rgba(36,211,238,0.18), transparent 22%), linear-gradient(180deg, #050814 0%, #090d1d 42%, #050814 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        pulseSoft: 'pulseSoft 2.8s ease-in-out infinite',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
