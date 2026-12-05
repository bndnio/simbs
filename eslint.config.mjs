import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import prettierRecommended from "eslint-plugin-prettier/recommended"

export default [
  {
    ignores: [".cache/", "public/", "node_modules/"],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "no-console": "off",
      // React must stay in scope for Gatsby's classic JSX runtime
      "no-unused-vars": ["warn", { varsIgnorePattern: "^React$" }],
      // Highlights sections are intentionally disabled with an early return
      "no-unreachable": "warn",
      "no-useless-assignment": "warn",
    },
  },
  prettierRecommended,
  {
    rules: {
      "prettier/prettier": "warn",
    },
  },
]
