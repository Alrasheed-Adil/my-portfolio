// Colours come from CSS variables in src/index.css, so light and dark themes share one set of class names.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: v("paper"),
        surface: v("surface"),
        ink: v("ink"),
        muted: v("muted"),
        rule: v("rule"),
        credit: v("credit"),
        debit: v("debit"),
        panel: v("panel"),
        "on-panel": v("on-panel"),
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { measure: "68ch" },
    },
  },
  plugins: [],
};
