import { stylelintConfig } from "@packages/config/stylelint/base.config";
import type { Config } from "stylelint";

export default {
  ...stylelintConfig,
  ignoreFiles: [...stylelintConfig.ignoreFiles, "apps/server-first-app/**"],
  overrides: [
    {
      files: ["packages/shared-styles/src/tokens.css"],
      rules: {
        "unit-disallowed-list": null,
      },
    },
  ],
} satisfies Config;
