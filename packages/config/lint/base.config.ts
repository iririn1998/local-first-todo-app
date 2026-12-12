import { fileURLToPath } from "node:url";
import type { OxlintConfig } from "vite-plus/lint";

/**
 * モジュールのファイルの絶対パスを返す。
 * Oxlint は JS プラグインを lint するパッケージから解決するため、このパッケージにインストールしたものを使うよう絶対パスで指定する。
 * @param specifier モジュールの指定子
 * @returns モジュールのファイルの絶対パス
 */
const resolveModule = (specifier: string) => fileURLToPath(import.meta.resolve(specifier));

/** 全パッケージで共通の lint 設定。lint と一緒に型チェックも行う */
export const baseLintConfig = {
  plugins: ["typescript", "oxc", "import"],
  jsPlugins: [
    { name: "vite-plus", specifier: resolveModule("vite-plus/oxlint-plugin") },
    { name: "jsdoc-js", specifier: resolveModule("eslint-plugin-jsdoc") },
  ],
  options: {
    typeAware: true,
    typeCheck: true,
  },
  rules: {
    "prefer-arrow-callback": "error",
    "func-style": ["error", "expression", { allowArrowFunctions: true }],
    "typescript/consistent-type-definitions": ["error", "type"],
    "vite-plus/prefer-vite-plus-imports": "error",
    "jsdoc-js/require-jsdoc": [
      "error",
      {
        publicOnly: true,
        require: {
          ArrowFunctionExpression: true,
          FunctionDeclaration: true,
          FunctionExpression: true,
        },
      },
    ],
    "import/extensions": ["error", "always", { ignorePackages: true }],
  },
} satisfies OxlintConfig;
