import { stylelintConfig } from "@packages/config/stylelint/base.config";
import type { Config } from "stylelint";

export default {
  ...stylelintConfig,
  overrides: [
    {
      files: ["src/tokens.css"],
      rules: {
        "unit-disallowed-list": null,
      },
    },
  ],
} satisfies Config;
