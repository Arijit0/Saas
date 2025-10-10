const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["*"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        zoomIn: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp var(--tw-animate-duration,0.8s) ease-out forwards",
        fadeInLeft:
          "fadeInLeft var(--tw-animate-duration,0.8s) ease-out forwards",
        zoomIn: "zoomIn var(--tw-animate-duration,0.6s) ease-out forwards",
      },
    },
  },
  // ...
};
