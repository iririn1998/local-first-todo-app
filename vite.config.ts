import { defineConfig } from "vite-plus";
import { baseLintConfig } from "@packages/config/lint/base.config";

// https://viteplus.dev/config/
export default defineConfig({
  fmt: {
    ignorePatterns: [],
  },
  lint: {
    ...baseLintConfig,
    ignorePatterns: ["apps/**", "packages/**"],
  },
});
