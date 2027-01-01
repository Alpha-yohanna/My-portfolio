export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        yellow: "#ffff00",
        butter: "#feff99",
        cream: "#fffdf5",
        sand: "#eee6d4",
        black: "#000000",
        coal: "#171717",
        muted: "#555555",
      },
      fontFamily: {
        sans: ["'Wix Madefor Text'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2.75rem, 5.7vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.045em" }],
        section: ["clamp(2.25rem, 4.8vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.04em" }],
        title: ["clamp(1.625rem, 2.6vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
