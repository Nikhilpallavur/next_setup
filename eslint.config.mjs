import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier";

export default defineConfig([
  /* ---------- Next.js presets ---------- */
  ...nextVitals,
  ...nextTs,

  /* ---------- Ignore paths ---------- */
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),

  /* ---------- Main rules ---------- */
  {
    files: ["**/*.{js,jsx,ts,tsx}"],

    rules: {
      /* ===== Core JS ===== */
      "no-console": ["error", { allow: ["warn", "error"] }],
      eqeqeq: ["error", "always"],
      curly: "error",
      "no-var": "error",
      "prefer-const": "error",
      "no-implicit-globals": "error",
      complexity: ["error", { max: 20 }],
      "max-depth": ["error", 4],
      "max-lines-per-function": ["error", { max: 250 }],
      "eol-last": "error",
      "no-multiple-empty-lines": "error",
      semi: ["error", "always"],
      "consistent-return": "error",
      "no-eval": "error",

      /* ===== Disable base rules handled by TS ===== */
      "no-unused-vars": "off",
      camelcase: "off",
      "no-shadow": "off",

      /* ===== TypeScript ===== */
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-shadow": "error",
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "parameter",
          format: ["camelCase"],
          leadingUnderscore: "allow",
        },
      ],

      /* ===== React / Next ===== */
      "react/no-unused-state": "off",
    },
  },

  /* ---------- Max lines per file ---------- */
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "max-lines": ["error", 250],
    },
  },

  /* ---------- Prettier (MUST be last) ---------- */
  prettier,
]);
