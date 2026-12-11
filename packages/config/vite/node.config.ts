import { defineConfig } from "vite-plus";

/** Node で動かすバックエンドで共通の Vite 設定。`src/index.ts` を ESM にバンドルする */
export default defineConfig({
  pack: {
    entry: ["src/index.ts"],
    platform: "node",
    format: "esm",
  },
});
