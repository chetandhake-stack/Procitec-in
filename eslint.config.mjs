import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import ts from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist/", ".astro/", ".next/", "out/", "build/", "next-env.d.ts"]),
  { files: ["**/*.mjs"], extends: [js.configs.recommended] },
  { files: ["**/*.ts"], extends: [ts.configs.recommended] },
  ...astro.configs.recommended,
  { files: ["**/*.astro"], languageOptions: { parserOptions: { parser: ts.parser } } },
]);
