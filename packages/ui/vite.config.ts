import { defineConfig, mergeConfig } from "vite-plus";
import reactConfig from "@packages/config/vite/react.config";

export default mergeConfig(
  reactConfig,
  defineConfig({
    pack: {
      entry: ["src/index.ts"],
      platform: "browser",
      format: "esm",
    },
  }),
);
