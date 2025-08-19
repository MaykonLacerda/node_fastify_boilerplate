import pluginJs from '@eslint/js';
import pluginTs from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import importPlugin from 'eslint-plugin-import';
import unusedImportsPlugin from 'eslint-plugin-unused-imports';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const namingConventionsDefaults = [
  {
    selector: 'default',
    format: ['strictCamelCase', 'UPPER_CASE', 'StrictPascalCase'],
  },
  {
    selector: 'import',
    format: null,
  },
  {
    selector: ['variable', 'classProperty'],
    format: ['strictCamelCase', 'UPPER_CASE', 'StrictPascalCase'],
  },
  {
    selector: ['classProperty', 'classMethod'],
    modifiers: ['private'],
    format: ['strictCamelCase', 'UPPER_CASE'],
    leadingUnderscore: 'allow',
  },
  {
    selector: ['enumMember'],
    format: ['UPPER_CASE'],
  },
  {
    selector: ['class', 'typeAlias', 'typeParameter', 'enum', 'interface'],
    format: ['StrictPascalCase'],
  },
  {
    selector: 'objectLiteralProperty',
    format: null,
  },
];

/** @type {import('eslint').Linter.Config[]} */
export default [
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,mjs,cjs,ts}'],
    languageOptions: {
      globals: globals.browser,
      parser: typescriptParser,
    },
    plugins: {
      'unused-imports': unusedImportsPlugin,
      import: importPlugin,
      '@typescript-eslint': pluginTs,
    },
    rules: {
      // Best practices
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/explicit-function-return-type': 'warn',
      '@typescript-eslint/explicit-module-boundary-types': 'off',

      // Readability
      'import/order': [
        'error',
        {
          'newlines-between': 'always',
          groups: ['external', 'internal'],
          pathGroups: [
            {
              pattern: 'src/**',
              group: 'internal',
              position: 'before',
            },
          ],
          pathGroupsExcludedImportTypes: ['internal'],
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'spaced-comment': 'warn',
      semi: ['error', 'always'],
      'prefer-template': 'warn',
      'prefer-spread': 'error',
      'prefer-object-spread': 'error',
      'object-shorthand': 'warn',
      'no-useless-call': 'error',
      'prefer-arrow-callback': 'warn',
      'no-useless-computed-key': 'warn',
      'no-useless-concat': 'error',
      'no-sequences': 'error',
      'no-new-wrappers': 'error',
      'no-floating-decimal': 'warn',
      'no-empty-static-block': 'error',
      'max-params': ['error', 6],
      'dot-notation': 'off',
      'default-param-last': 'off',
      '@typescript-eslint/default-param-last': 'error',
      'default-case-last': 'error',
      camelcase: 'off',
      '@typescript-eslint/naming-convention': [
        'error',
        ...namingConventionsDefaults,
      ],
      '@typescript-eslint/prefer-enum-initializers': 'error',
      'no-new-native-nonconstructor': 'error',
      'no-implicit-coercion': 'error',
      'no-nested-ternary': 'error',
      'no-else-return': 'warn',
      'no-lonely-if': 'warn',
      'no-return-assign': 'error',
      'no-unneeded-ternary': 'warn',
      'no-useless-return': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/array-type': [
        'warn',
        {
          default: 'array-simple',
        },
      ],
      '@typescript-eslint/class-literal-property-style': 'warn',
      '@typescript-eslint/consistent-generic-constructors': 'warn',
      '@typescript-eslint/consistent-indexed-object-style': 'warn',
      '@typescript-eslint/no-confusing-non-null-assertion': 'error',
      '@typescript-eslint/no-useless-empty-export': 'warn',
      '@typescript-eslint/prefer-function-type': 'warn',
      '@typescript-eslint/sort-type-constituents': 'warn',
      '@typescript-eslint/unified-signatures': 'warn',
      quotes: ['error', 'single', { avoidEscape: true }],

      // Performance
      'no-trailing-spaces': 'error',
      'no-return-await': 'error',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],

      // Maintainability
      complexity: ['error', 10],

      // Error prevention
      'no-bitwise': 'error',
      'no-self-compare': 'error',
      'no-promise-executor-return': 'error',
      'array-callback-return': 'error',
      'no-unreachable-loop': 'error',
      'no-template-curly-in-string': 'error',
      'no-constant-binary-expression': 'error',
      '@typescript-eslint/no-duplicate-enum-values': 'error',
      '@typescript-eslint/no-dynamic-delete': 'error',
      '@typescript-eslint/no-non-null-asserted-nullish-coalescing': 'error',
      '@typescript-eslint/prefer-for-of': 'error',
      '@typescript-eslint/no-unsafe-declaration-merging': 'error',
      '@typescript-eslint/no-invalid-void-type': 'error',
      'import/no-duplicates': 'error',
    },
  },
];
