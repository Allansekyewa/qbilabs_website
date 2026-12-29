/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1220',
        paper: '#F7F8FA',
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
        mist: '#EEF1F4',
        rule: '#D8DEE6',
      },
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 6vw, 4.75rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2.15rem, 4.2vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(1.75rem, 3.2vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        page: '1120px',
      },
      letterSpacing: {
        section: '0.16em',
      },
    },
  },
  plugins: [],
};
