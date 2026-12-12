import { defineConfig } from "vite-plus";
import { reactLintConfig } from "@packages/config/lint/react.config";

// https://viteplus.dev/config/
export default defineConfig({
  fmt: {
    ignorePatterns: [],
  },
  lint: {
    plugins: ["typescript", "oxc", "import"],
    jsPlugins: [
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
      { name: "jsdoc-js", specifier: "eslint-plugin-jsdoc" },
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
    overrides: [
      {
        files: ["apps/*/frontend/**", "packages/ui/**"],
        ...reactLintConfig,
      },
      {
        files: ["apps/server-first-app/frontend/**"],
        plugins: ["react"],
        rules: {
          "react/forbid-component-props": "off",
        },
      },
    ],
  },
});
