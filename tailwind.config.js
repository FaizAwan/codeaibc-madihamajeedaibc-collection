export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F1',
        cream: '#F3EEE5',
        sand: '#E7DFD2',
        ink: '#16130F',
        charcoal: '#2B2620',
        stone: '#8A8177',
        champagne: '#B99656',
        champagneLight: '#D8BE8C',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
};