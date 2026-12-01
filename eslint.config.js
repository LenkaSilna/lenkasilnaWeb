import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import prettierConfig from 'eslint-config-prettier'
import prettier from 'eslint-plugin-prettier'

export default tseslint.config(
	{
		ignores: [
			'dist',
			'node_modules',
			'.next',
			'playwright-report',
			'test-results',
			'reports',
			'*.cjs',
			'next-env.d.ts',
		],
	},
	{
		extends: [
			js.configs.recommended,
			...tseslint.configs.recommended,
			prettierConfig,
		],
		files: ['**/*.{js,jsx,ts,tsx}'],
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
		},
		plugins: {
			'react-hooks': reactHooks,
			'react-refresh': reactRefresh,
			'prettier': prettier,
		},
		rules: {
			...reactHooks.configs.recommended.rules,
			'constructor-super': 'off',
			'react-refresh/only-export-components': [
				'warn',
				{allowConstantExport: true},
			],
			'prettier/prettier': 'error',
		},
	},
	{
		// Playwright fixtures call `use`, which is not a React hook.
		files: ['tests/**/*.ts'],
		rules: {'react-hooks/rules-of-hooks': 'off'},
	}
)
