import { defineConfig, lazyPlugins } from "vite-plus";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
  plugins: lazyPlugins(() => [react(), babel({ presets: [reactCompilerPreset()] })]),
  pack: {
    entry: ["src/index.ts"],
    platform: "browser",
    format: "esm",
  },
  test: {
    environment: "happy-dom",
    globals: true,
  },
});
