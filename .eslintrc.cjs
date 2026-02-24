module.exports = {
	parser: '@typescript-eslint/parser', // <-- Specify the TypeScript parser
	env: { browser: true, es2020: true },
	extends: [
		'eslint:recommended',
		'plugin:react/recommended',
		'plugin:react/jsx-runtime',
		'plugin:@typescript-eslint/recommended',
		'plugin:react-hooks/recommended',
		'next/core-web-vitals'
	],
	parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
	settings: { react: { version: '18.2' } },
	plugins: ['react-refresh', '@typescript-eslint'],
	rules: {
		'react-refresh/only-export-components': 'warn',
		// Temporarily disable specific rules:
		'@next/next/no-img-element': 'off', // Disable Next.js image rule
		'jsx-a11y/alt-text': 'off', // Disable alt text rule
		'@typescript-eslint/no-explicit-any': 'off', // Disable rule against 'any' type
		'@typescript-eslint/no-unused-vars': 'warn', // Downgrade unused vars to warning, or 'off'
		'@next/next/no-html-link-for-pages': 'off', // Disable rule against using <a> for navigation
		'react/no-unescaped-entities': 'off' // Disable rule against unescaped quotes/apostrophes in JSX
	}
};
