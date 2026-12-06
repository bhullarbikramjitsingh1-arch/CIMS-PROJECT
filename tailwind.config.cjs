const { join } = require('node:path');

module.exports = {
  content: [join(__dirname, 'index.html')],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Segoe UI', 'Arial', 'sans-serif'],
        heading: ['Segoe UI', 'Arial', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#edf1f7',
          100: '#dce5f1',
          200: '#becde2',
          300: '#a2b5d0',
          400: '#819abb',
          500: '#6b85aa',
          600: '#566e91',
          700: '#465d7e',
          800: '#394d6a',
          900: '#303f57',
          950: '#222d3e'
        },
        navy: {
          800: '#303c51',
          900: '#273347',
          950: '#1c2637'
        }
      }
    }
  }
};
