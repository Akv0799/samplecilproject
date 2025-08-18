
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";
import unicorn from "eslint-plugin-unicorn";

export default defineConfig([
  {
    ignores: [
      "**/*.config.ts", // just in case
      "**/*.d.ts",
      "**/node_modules/**",
      "**/dist/**",
    ],
  },
  // === BLOCK JS/JSX FILES ===
  // {
  //   files: ["**/*.{js,jsx}"],
  //   rules: {
  //     "no-restricted-syntax": [
  //       "error",
  //       {
  //         selector: "Program",
  //         message:
  //           "Only TypeScript (.ts/.tsx) files allowed. Delete this JavaScript file.",
  //       },
  //     ],
  //   },
  // },

  // === BASE CONFIG ===
  js.configs.recommended,
  tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,

  // === MAIN RULES ===
  // {
  //   // requested extensions
  //   files: ["**/*.{ts,mts,cts,tsx}"],
  //   plugins: {
  //     react: pluginReact,
  //     unicorn: unicorn,
  //   },
  //    settings: {
  //       react: {
  //         version: "detect", // Automatically detect the React version
  //       },
  //     },
  //   languageOptions: {
  //     parserOptions: {
  //       ecmaVersion: "latest", // Use the latest ECMAScript version
  //       sourceType: "module", // Use ES modules
  //       jsxpragma: "React", // Use React JSX pragma
  //     },
  //     globals: {
  //       ...globals.browser,
  //       ...globals.node,
  //       ...globals.jest,
  //     },
  //     parser: tseslint.parser, // Use TypeScript parser
  //   },
  //   rules: {
  //     // TypeScript
  //     "no-unused-vars": [
  //       "error",
  //       {
  //         argsIgnorePattern: "^_", // Ignore unused variables starting with an underscore
  //         varsIgnorePattern: "^_", // Ignore unused variables starting with an underscore
  //         //caughtErrors: "none", // Do not report unused caught errors
  //       },
  //     ],
  //     // "no-explicit-any": "error", // Disallow 'any' type

  //     // React
  //     "react/jsx-uses-react": "error",
  //     "react/jsx-uses-vars": "error",
  //     "react/jsx-filename-extension": ["error", { extensions: [".tsx"] }],

  //     // File Naming Conventions
  //     "unicorn/filename-case": [
  //       "error",
  //       {
  //         cases: {
  //           pascalCase: true, // PascalCase for component files
  //           kebabCase: true, // kebab-case for non-component files
  //         },
  //         ignore: [
  //           "\\.ts$",  // ignore TypeScript files
  //           "\\.d\\.ts$", // ignore type declaration files
  //           "\\.config\\.(js|ts)$", // ignore config files
  //           "^vite-env\\.d\\.ts$", // ignore Vite env files
  //         ],
  //       },
  //     ],

  //     // Extra rules
  //     "no-console": ["error", { allow: ["warn", "error"] }],
  //     "prefer-const": "error",
  //     "no-constant-condition": "off"
  //   },
  // },
  // {
  //   files: ["**/*.tsx"],
  //   rules: {
  //     "react/jsx-pascal-case": [
  //       "error",
  //       {
  //         allowAllCaps: false,
  //         ignore: ["Icon", "Button", "Input"],
  //       },
  //     ],
  //   },
  // },

  // === BLOCK JSX IN .TS FILES ===
  // {
  //   files: ["**/*.ts"],
  //   rules: {
  //     "no-unused-vars": "error",
  //     "no-restricted-syntax": [
  //       "error",
  //       {
  //         selector: "JSXElement",
  //         message: "JSX is only allowed in .tsx files",
  //       },
  //     ],
  //   },
  // },
]);
