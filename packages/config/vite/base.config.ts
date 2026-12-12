import { defineConfig } from "vite-plus";
import { baseFmtConfig } from "../fmt/base.config.ts";
import { baseLintConfig } from "../lint/base.config.ts";

/** ビルドもテストもしないパッケージで共通の Vite 設定。lint とフォーマットの設定だけを持つ */
export default defineConfig({
  lint: baseLintConfig,
  fmt: baseFmtConfig,
});
