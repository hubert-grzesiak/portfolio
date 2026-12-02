import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // explicit version: eslint-plugin-react's "detect" calls context.getFilename, removed in ESLint 10
    settings: { react: { version: "19.3" } },
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
  globalIgnores([
    ".next/**",
    ".velite/**",
    "next-env.d.ts",
    // archived homepages (/v1, /v2) are kept as-is
    "app/v1/**",
    "app/v2/**",
    "components/home/**",
    "components/v2/**",
  ]),
]);
