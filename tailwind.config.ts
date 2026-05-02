import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: '#ff385c',
        'brand-dark': '#e00b41',
        'near-black': '#222222',
        secondary: '#6a6a6a',
        surface: '#f2f2f2',
        legal: '#428bff',
        'border-gray': '#c1c1c1',
        luxe: '#460479',
        plus: '#92174d',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', '"Helvetica Neue"', 'sans-serif'],
      },
      borderRadius: {
        btn: '8px',
        badge: '14px',
        card: '20px',
        large: '32px',
      },
      boxShadow: {
        card: 'rgba(0,0,0,0.02) 0px 0px 0px 1px, rgba(0,0,0,0.04) 0px 2px 6px, rgba(0,0,0,0.1) 0px 4px 8px',
        hover: 'rgba(0,0,0,0.08) 0px 4px 12px',
        active: 'rgb(255,255,255) 0px 0px 0px 4px, rgba(0,0,0,0.08) 0px 4px 12px',
      },
      keyframes: {
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'slide-up': 'slide-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
