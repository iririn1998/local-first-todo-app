import { defineConfig, lazyPlugins } from "vite-plus";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

// https://viteplus.dev/config/
export default defineConfig({
  plugins: lazyPlugins(() => [react(), babel({ presets: [reactCompilerPreset()] })]),
  fmt: {
    ignorePatterns: [],
  },
  lint: {
    plugins: ["react", "typescript", "oxc", "import"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    rules: {
      "prefer-arrow-callback": "error",
      "func-style": ["error", "expression", { allowArrowFunctions: true }],
      "react/function-component-definition": [
        "error",
        {
          namedComponents: "arrow-function",
          unnamedComponents: "arrow-function",
        },
      ],
      "typescript/consistent-type-definitions": ["error", "type"],
      "react/rules-of-hooks": "error",
      "react/only-export-components": ["error", { allowConstantExport: true }],
      "vite-plus/prefer-vite-plus-imports": "error",
      "import/extensions": ["error", "always", { ignorePackages: true }],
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
  },
  test: {
    environment: "happy-dom",
    globals: true,
  },
});
