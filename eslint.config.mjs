import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

export default defineConfig([
  globalIgnores([".next/**", "next-env.d.ts", "coverage/**"]),
  ...nextVitals,
  ...nextTypeScript,
  prettier,
]);
