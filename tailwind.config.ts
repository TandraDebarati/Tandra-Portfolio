import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 60px rgba(84, 209, 255, 0.14)',
        soft: '0 20px 80px rgba(0, 0, 0, 0.24)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top left, rgba(84,209,255,0.16), transparent 25%), radial-gradient(circle at 80% 10%, rgba(124,58,237,0.18), transparent 18%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
