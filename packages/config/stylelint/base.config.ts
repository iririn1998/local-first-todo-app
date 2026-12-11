import type { Config } from "stylelint";

/** Stylelint の共通設定。 */
export const stylelintConfig = {
  ignoreFiles: ["**/dist/**", "**/storybook-static/**"],
  rules: {
    "unit-disallowed-list": ["px", "s", "ms"],
    "property-disallowed-list": ["font-family", "font-size", "font-weight", "line-height"],
    "declaration-property-value-allowed-list": {
      font: ["/^var\\(--font-[a-z-]+\\)$/"],
      "/^(opacity|fill-opacity|stroke-opacity)$/": ["0", "1", "/^var\\(--opacity-[a-z-]+\\)$/"],
    },
    "declaration-block-no-shorthand-property-overrides": true,
  },
} satisfies Config;
