/* Shared Tailwind preset. Use as: presets: [require("@trade-automata/design/tailwind-preset")]
 * and import "@trade-automata/design/tokens.css" once in the app's global CSS.
 * Every color reads a CSS variable from tokens.css and supports alpha. */
const c = (name) => `hsl(var(--${name}) / <alpha-value>)`;
const scale = (prefix) =>
  Object.fromEntries([1, 2, 3, 4, 5].map((n) => [String(n), c(`${prefix}-${n}`)]));

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        background: c("background"),
        foreground: { DEFAULT: c("foreground"), 2: c("foreground-2") },
        card: { DEFAULT: c("card"), foreground: c("card-foreground") },
        popover: { DEFAULT: c("popover"), foreground: c("popover-foreground") },
        primary: { DEFAULT: c("primary"), foreground: c("primary-foreground") },
        secondary: { DEFAULT: c("secondary"), foreground: c("secondary-foreground") },
        muted: { DEFAULT: c("muted"), foreground: c("muted-foreground") },
        accent: { DEFAULT: c("accent"), foreground: c("accent-foreground") },
        destructive: { DEFAULT: c("destructive"), foreground: c("destructive-foreground") },
        border: { DEFAULT: c("border"), strong: c("border-strong") },
        input: c("input"),
        ring: c("ring"),
        panel: { 2: c("panel-2") },
        sunk: c("sunk"),
        chrome: c("chrome"),
        selection: c("selection"),
        "row-line": c("row-line"),
        chip: { DEFAULT: c("chip"), line: c("chip-line") },
        positive: c("positive"),
        negative: c("negative"),
        neutral: c("neutral"),
        warning: c("warning"),
        highlight: c("highlight"),
        violet: c("violet"),
        "buy-bg": c("buy-bg"),
        "sell-bg": c("sell-bg"),
        "paper-tag": { bg: c("paper-tag-bg"), fg: c("paper-tag-fg") },
        "live-tag": { bg: c("live-tag-bg"), fg: c("live-tag-fg") },
        gain: scale("gain"),
        loss: scale("loss"),
        chart: { ...scale("chart"), bg: c("chart-bg"), grid: c("chart-grid") },
        sidebar: {
          DEFAULT: c("sidebar-background"),
          foreground: c("sidebar-foreground"),
          primary: c("sidebar-primary"),
          "primary-foreground": c("sidebar-primary-foreground"),
          accent: c("sidebar-accent"),
          "accent-foreground": c("sidebar-accent-foreground"),
          border: c("sidebar-border"),
          ring: c("sidebar-ring"),
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
};
