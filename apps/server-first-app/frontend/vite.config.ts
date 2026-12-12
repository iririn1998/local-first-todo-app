import { defineConfig, mergeConfig } from "vite-plus";
import reactConfig from "@packages/config/vite/react.config";

export default mergeConfig(
  reactConfig,
  defineConfig({
    server: {
      port: 5174,
      strictPort: true,
      proxy: {
        "/api": {
          target: "http://localhost:3001",
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
    lint: {
      overrides: [
        {
          files: ["**"],
          rules: {
            "react/forbid-component-props": "off",
          },
        },
      ],
    },
  }),
);
