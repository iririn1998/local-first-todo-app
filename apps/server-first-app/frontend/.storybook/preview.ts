// アプリ（src/main.tsx）と同じグローバル CSS を読み込み、本番と同じ見た目でコンポーネントを確認できるようにする
import "@packages/shared-styles/global.css";
import "../src/index.css";

export { default } from "@packages/config/storybook/preview.config";
