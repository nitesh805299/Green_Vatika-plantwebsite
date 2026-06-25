/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    screens: {
      sm: "340px",
      md: "540px",
      lg: "768px",
      xl: "1180px",
    },

    container: {
      center: true,
      padding: {
        DEFAULT: "12px",
        md: "32px",
      },
    },

    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        kalnia: ["Kalnia Glaze", "serif"],
        dmserif: ["DM Serif Text", "serif"],
        roboto: ["Roboto", "sans-serif"],
        lobsterTwo: ["Lobster Two", "sans-serif"],
        lobster: ["Lobster", "sans-serif"],
      },

      keyframes: {
        move: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-1rem)" },
        },

        rotate: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },

        scaleUp: {
          "0%, 100%": { transform: "scale(0.8)" },
          "50%": { transform: "scale(1.2)" },
        },
      },

      animation: {
        movingY: "move 3s linear infinite",
        rotating: "rotate 15s linear infinite",
        scaling: "scaleUp 3s linear infinite",
      },
    },
  },
  plugins: [],
};