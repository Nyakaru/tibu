module.exports = {
	parserOptions: {
		ecmaFeatures: {
			jsx: true,
		},
		ecmaVersion: 2018,
		sourceType: 'module',
	},
	extends: [
		'airbnb',
		'tibu-base',
		'plugin:react/recommended',
		'plugin:react-hooks/recommended',
		'plugin:jsx-a11y/recommended',
		// Prettier always need to be the last extend
		'plugin:prettier/recommended',
	],
	env: {
		browser: true,
		es6: true,
		node: true,
	},
	globals: {
		Atomics: 'readonly',
		SharedArrayBuffer: 'readonly',
		React: 'writable',
		JSX: 'readonly',
	},
	settings: {
		react: {
			version: 'detect',
		},
	},
	rules: {
		'jsx-a11y/anchor-is-valid': [
			'error',
			{
				components: ['Link'],
				specialLink: ['hrefLeft', 'hrefRight'],
				aspects: ['invalidHref', 'preferButton'],
			},
		],
		'jsx-a11y/interactive-supports-focus': 'warn',
		'jsx-a11y/no-autofocus': 'warn',
		'react/no-unknown-property': 'warn',
		'react/display-name': 'off',
		'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
		'react/prop-types': 'off',
		'react/react-in-jsx-scope': 'off',
		'react-hooks/exhaustive-deps': 'warn', // Checks effect dependencies
		'new-cap': 'off',
		'react-hooks/rules-of-hooks': 'error', // Checks rules of Hooks
		'react/function-component-definition': 'off',
		// to investigate
		'react/jsx-pascal-case': 'warn',
		'react/jsx-no-undef': 'off',
		'react/require-default-props': 'off',
		'react/no-unused-prop-types': 'warn',
		eqeqeq: 'warn',
		'no-console': 'off',
		'react/jsx-props-no-spreading': 'off',
		'import/no-extraneous-dependencies': 'warn',
		'react/destructuring-assignment': 'off',
		'react/no-unstable-nested-components': 'warn',
		'react/no-array-index-key': 'warn',
		'no-unused-expressions': 'warn',
		'default-case': 'warn',
		'array-callback-return': 'warn',
		'no-promise-executor-return': 'warn',
		'jsx-a11y/label-has-associated-control': 'warn',
		'react/jsx-no-useless-fragment': 'warn',
		'no-restricted-globals': 'warn',
		'@typescript-eslint/ban-types': 'warn',
		'no-multi-assign': 'warn',
		'@typescript-eslint/naming-convention': 'off',
	},
};
