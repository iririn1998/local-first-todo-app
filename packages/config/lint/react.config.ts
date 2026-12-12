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
    "react/forbid-component-props": [
      "error",
      {
        forbid: ["className", "style"].map((propName) => ({
          propName,
          allowedForPatterns: ["Aria*"],
          message:
            "コンポーネントの見た目は親から変えず、props（variant など）で切り替えてください。配置や大きさは親の要素で決めます。React Aria Components の部品には Aria を付けた名前で import すれば渡せます",
        })),
      },
    ],
  },
} satisfies Omit<OxlintOverride, "files">;
