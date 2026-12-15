import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Project docs and design sheets are not app code.
    ".claude/**",
    ".impeccable/**",
    "design/**",
    "brand/**",
  ]),
]);

export default eslintConfig;
