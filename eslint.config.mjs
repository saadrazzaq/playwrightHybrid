// @ts-check
import prettierPlugin from 'eslint-plugin-prettier';
import playwright from 'eslint-plugin-playwright';

const prettierConfig = {
  semi: true,
  tabWidth: 2,
  useTabs: false,
  printWidth: 80,
  singleQuote: true,
  trailingComma: 'es5',
  bracketSpacing: true,
  arrowParens: 'always',
  proseWrap: 'preserve',
};

/** @type {import('eslint').Linter.FlatConfig[]} */
const config = [
  {
    ignores: ['node_modules', 'dist', 'playwright-report', 'test-results'],
  },
  {
    files: ['**/*.js', '**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    plugins: {
      prettier: prettierPlugin,
      playwright,
    },
    rules: {
      'prettier/prettier': ['error', prettierConfig],
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      'no-console': 'off',
      'prefer-const': 'error',
      'playwright/missing-playwright-await': 'error',
      'playwright/no-page-pause': 'error',
      'playwright/no-useless-await': 'error',
      'playwright/no-skipped-test': 'warn',
    },
  },
];

export default config;
