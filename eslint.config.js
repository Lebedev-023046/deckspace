import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
	globalIgnores(["dist"]),
	{
		plugins: ["react-component-name"],
		files: ["**/*.{ts,tsx}"],
		extends: [
			js.configs.recommended,
			tseslint.configs.recommended,
			reactHooks.configs.flat.recommended,
			reactRefresh.configs.vite,
			"plugin:react-component-name/recommended",
		],
		rules: {
			"react-refresh/only-export-components": "off",
			"prefer-arrow-callback": ["error", { allowNamedFunctions: true }],

			"react-component-name/react-component-name": [
				"error",
				{
					targets: ["memo", "forwardRef", "reatomComponent" || "observer"],
				},
			],
		},
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
	},
]);
