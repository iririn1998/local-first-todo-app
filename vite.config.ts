import { defineConfig } from "vite-plus";
import { baseFmtConfig } from "@packages/config/fmt/base.config";
import { baseLintConfig } from "@packages/config/lint/base.config";

const packagePatterns = ["apps/**", "packages/**"];

// https://viteplus.dev/config/
export default defineConfig({
  fmt: {
    ...baseFmtConfig,
    ignorePatterns: [...baseFmtConfig.ignorePatterns, ...packagePatterns],
  },
  lint: {
    ...baseLintConfig,
    ignorePatterns: packagePatterns,
  },
});
