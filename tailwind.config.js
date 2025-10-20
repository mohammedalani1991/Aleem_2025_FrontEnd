const colors = require('tailwindcss/colors')

module.exports = {
  darkMode: 'class',
    content: [
      './public/**/*.html',
      './src/**/*.{vue,js,ts,jsx,tsx}',
      "./node_modules/flowbite/**/*.js"
    ],
    theme: {
      screens: {
        sm: '480px',
        md: '768px',
        lg: '976px',
        xl: '1440px',
      },
      colors: {
        primary: colors.blue,
        secondory: colors.sky,
        accent: colors.rose,
      },
      
      extend: {
        spacing: {
          '128': '32rem',
          '144': '36rem',
        },
        borderRadius: {
          '4xl': '2rem',
        }
      }
    },  
    plugins: [
      require('tailwindcss-rtl'),
      require('flowbite/plugin')
    ],
  
  };
  