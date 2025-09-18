import pluginJs from "@eslint/js"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

/** @type {import('eslint').Linter.Config[]} */
export default defineConfig([
  globalIgnores(["**/dist/*", "node_modules/*", "**/node_modules/*"]),
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "indent": ["error", 2, { "SwitchCase": 1 }],
      "quotes": ["error", "double", { "avoidEscape": true, "allowTemplateLiterals": true }],
      "semi": ["error", "never"],
      "comma-dangle": ["error", "never"],
      "keyword-spacing": ["error", { "before": true, "after": true }],
      "no-multiple-empty-lines": ["error", { "max": 1, "maxEOF": 0, "maxBOF": 0 }]
    }
  },
  {
    files: ["**/*.ts"],
    rules: {
      "no-unused-vars": ["error", { "varsIgnorePattern": "^_" }],
      "@typescript-eslint/no-unused-vars": ["error", { "varsIgnorePattern": "^_" }]
    }
  }
])
