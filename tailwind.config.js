/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        kalamehblack: ["KALAMEH-BLACK", "cursive"],
        kalamehbold: ["KALAMEH-BOLD", "cursive"],
        kalamehregular: ["KALAMEH-REGULAR", "cursive"],
        kalamehthin: ["KALAMEH-THIN", "cursive"],
        PeydaThin: ["PEYDA-REGULAR", "cursive"],
        PeydaRegular: ["PEYDA-THIN", "cursive"],
        PeydaBold: ["PEYDA-BOLD", "cursive"],
        PeydaBlack: ["PEYDA-BLACK", "cursive"],
        PeydaMedium: ["PEYDA-MEDIUM", "cursive"],
      },

      backgroundImage: () => ({
        Vector2: "url('/src/img/Vector2.png')",
        Vector6: "url('/src/img/Vector6.png')",
      }),
    },
    screens: {
      lx: { min: "279px", max: "361px" },
      ls: { min: "362px", max: "378px" },
      xs: { min: "389px", max: "500px" },
      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1024px",
      // => @media (min-width: 1024px) { ... }

      xl: "1140px",
      // => @media (min-width: 1280px) { ... }
    },
  },
  plugins: [
    require("tailwindcss-inner-border"),
    require("tailwind-scrollbar-hide"),
  ],
};
