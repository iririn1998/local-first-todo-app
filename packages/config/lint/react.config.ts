import type { OxlintOverride } from "vite-plus/lint";

/** React を使うパッケージで共通の lint 設定。ルートの `vite.config.ts` の `lint.overrides` で対象のファイルを指定して使う */
export const reactLintConfig = {
  plugins: ["react"],
  rules: {
    "react/function-component-definition": [
      "error",
      {
        namedComponents: "arrow-function",
        unnamedComponents: "arrow-function",
      },
    ],
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["error", { allowConstantExport: true }],
    "no-restricted-imports": [
      "error",
      {
        paths: [
          {
            name: "react",
            importNames: ["useMemo", "useCallback", "memo"],
            message: "React Compiler が自動でメモ化するため不要です",
          },
        ],
      },
    ],
  },
} satisfies Omit<OxlintOverride, "files">;
