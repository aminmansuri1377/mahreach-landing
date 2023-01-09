/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [ "./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {
      fontFamily : {
        'kalamehblack': ['KALAMEH-BLACK', 'cursive'],
        'kalamehbold': ['KALAMEH-BOLD', 'cursive'],
        'kalamehregular': ['KALAMEH-REGULAR', 'cursive'],
        'kalamehthin': ['KALAMEH-THIN', 'cursive']

      },
     
      backgroundImage: () => ({
        'Vector2': "url('/src/img/Vector2.png')",
        'Vector6': "url('/src/img/Vector6.png')",
        
      })
      
    },
  },
  plugins: [require("tailwindcss-inner-border"),
  require('tailwind-scrollbar-hide')
  ],
 
}
