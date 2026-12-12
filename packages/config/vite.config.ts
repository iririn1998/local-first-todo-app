import { defineConfig } from "vite-plus";
import { baseLintConfig } from "./lint/base.config.ts";

export default defineConfig({
  lint: baseLintConfig,
});
