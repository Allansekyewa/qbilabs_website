/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        paper: '#ffffff',
        deep: {
          DEFAULT: '#0A2540',
          50: '#E6ECF2',
          100: '#C9D6E3',
          200: '#93ADCB',
          300: '#5E84B3',
          400: '#2A5B98',
          500: '#0A2540',
          600: '#08203A',
          700: '#061A30',
          800: '#041225',
          900: '#020B18',
        },
        mist: '#F4F6F8',
        rule: '#E2E6EB',
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6vw, 5rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 3.75rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.875rem, 3.5vw, 2.75rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
      },
      maxWidth: {
        page: '1240px',
      },
    },
  },
  plugins: [],
};
