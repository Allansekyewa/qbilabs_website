/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#031335',
        paper: '#FFFFFF',
        navy: {
          DEFAULT: '#030B1D',
          50: '#E8EEF8',
          100: '#C9D6EE',
          600: '#092256',
          700: '#06183F',
          800: '#030B1D',
          900: '#02102D',
        },
        deep: {
          DEFAULT: '#092256',
          50: '#E8EEF8',
          100: '#C9D6EE',
          200: '#93ADCB',
          300: '#5E84B3',
          400: '#2A5B98',
          500: '#092256',
          600: '#071C46',
          700: '#06183F',
          800: '#041225',
          900: '#030B1D',
        },
        accent: '#1D4ED8',
        qorange: '#FF6B00',
        mist: '#F4F7FB',
        skyband: '#E8F1FF',
        rule: '#E4EAF2',
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.6rem, 5.6vw, 4.35rem)', { lineHeight: '1.05', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2rem, 4vw, 3.15rem)', { lineHeight: '1.12', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(1.7rem, 3vw, 2.35rem)', { lineHeight: '1.18', letterSpacing: '-0.025em' }],
      },
      maxWidth: {
        page: '1180px',
      },
      letterSpacing: {
        section: '0.14em',
      },
      boxShadow: {
        card: '0 18px 50px rgba(3, 11, 29, 0.08)',
      },
    },
  },
  plugins: [],
};
