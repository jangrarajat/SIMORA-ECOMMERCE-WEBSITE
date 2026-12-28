export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas:  "#F7F4EF",
        ink:     "#171717",
        muted:   "#77736D",
        accent:  "#B69A78",
        olive:   "#777B5B",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans:  ['"Inter"', "system-ui", "sans-serif"],
      },
      letterSpacing: { editorial: "0.08em", wide: "0.18em" },
      boxShadow: { soft: "0 1px 2px rgba(23,23,23,0.04), 0 12px 40px rgba(23,23,23,0.06)" },
      transitionTimingFunction: { luxe: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};