import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import prettierConfig from 'eslint-config-prettier'

const LINT_FILES = [
  'src/**/*.ts',
  'scripts/**/*.mjs',
  'tests/**/*.ts',
  'eslint.config.js',
  'vitest.config.mjs'
]

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended.map(config => ({
    ...config,
    files: LINT_FILES
  })),
  {
    files: LINT_FILES,
    languageOptions: {
      parserOptions: {
        ecmaVersion: 2022,
        sourceType: 'module'
      },
      globals: {
        Buffer: 'readonly',
        NodeJS: 'readonly',
        URL: 'readonly',
        clearInterval: 'readonly',
        clearTimeout: 'readonly',
        console: 'readonly',
        global: 'readonly',
        performance: 'readonly',
        process: 'readonly',
        queueMicrotask: 'readonly',
        setImmediate: 'readonly',
        setInterval: 'readonly',
        setTimeout: 'readonly',
        structuredClone: 'readonly'
      }
    },
    rules: {
      ...prettierConfig.rules,
      'no-undef': 'off',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-restricted-globals': [
        'error',
        { name: '__dirname', message: 'Pure ESM 代码禁止使用 CommonJS __dirname，请改用 import.meta.dirname 或 import.meta.url。' },
        { name: '__filename', message: 'Pure ESM 代码禁止使用 CommonJS __filename，请改用 import.meta.filename 或 import.meta.url。' },
        { name: 'require', message: 'Pure ESM 代码禁止直接调用 CommonJS require()，请使用静态/动态 import 或 node:module createRequire。' }
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-require-imports': 'error',
      '@typescript-eslint/no-non-null-assertion': 'off',
      'no-console': 'off',
      'prefer-const': ['error', { ignoreReadBeforeAssign: true }],
      'no-var': 'error'
    }
  },
  {
    ignores: [
      'node_modules/',
      'dist/',
      'coverage/',
      'docs/.vitepress/dist/',
      'docs/.vitepress/cache/',
      'examples/*/dist/',
      'examples/*/node_modules/'
    ]
  }
]
