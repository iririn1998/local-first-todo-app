import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { defineMain } from "@storybook/react-vite/node";

/**
 * パッケージのディレクトリの絶対パスを返す。
 * Storybook はフレームワークやアドオンの名前を各パッケージの `.storybook` から解決するため、
 * このパッケージにインストールしたものを使うよう絶対パスで指定する。
 * @param name パッケージ名
 * @returns パッケージのディレクトリの絶対パス
 */
const resolvePackage = (name: string) =>
  dirname(fileURLToPath(import.meta.resolve(`${name}/package.json`)));

/** Storybook の共通設定。各パッケージの `src` 以下にあるストーリーを読み込む */
export default defineMain({
  framework: resolvePackage("@storybook/react-vite"),
  stories: ["../src/**/*.@(mdx|stories.@(ts|tsx))"],
  addons: [resolvePackage("@storybook/addon-docs"), resolvePackage("@storybook/addon-a11y")],
});
