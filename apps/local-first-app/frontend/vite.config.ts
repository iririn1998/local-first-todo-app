import { defineConfig, mergeConfig } from "vite-plus";
import reactConfig from "@packages/config/vite/react.config";

export default mergeConfig(
  reactConfig,
  defineConfig({
    server: {
      port: 5173,
      strictPort: true,
    },
  }),
);
