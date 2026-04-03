import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated Strapi artifacts:
    "cms/build/**",
    "cms/dist/**",
    "cms/.cache/**",
    "cms/.tmp/**",
    "cms/types/generated/**",
    "cms/src/admin/*.example.ts",
    "cms/src/admin/*.example.tsx",
  ]),
]);

export default eslintConfig;
