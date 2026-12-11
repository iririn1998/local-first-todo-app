import { defineConfig, lazyPlugins } from "vite-plus";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

/** React を使うパッケージで共通の Vite 設定。React Compiler を有効にし、テストは happy-dom で実行する */
export default defineConfig({
  plugins: lazyPlugins(() => [react(), babel({ presets: [reactCompilerPreset()] })]),
  test: {
    environment: "happy-dom",
    globals: true,
  },
});
