const namingConventionsDefaults = [
  {
    selector: 'default',
    format: ['strictCamelCase'],
  },
  {
    selector: ['variable', 'classProperty'],
    format: ['strictCamelCase', 'UPPER_CASE'],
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
    selector: ['class', 'typeAlias', 'typeParameter', 'enum'],
    format: ['StrictPascalCase'],
  },
  {
    selector: ['interface'],
    format: ['PascalCase'],
    custom: {
      regex: '^I([A-Z][a-z]+){1,}', // Obriga o Uso do I no início do nome da interface
      match: true,
    },
  },
  {
    selector: 'objectLiteralProperty',
    format: null,
  },
];

module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: 'tsconfig.eslint.json',
  },
  plugins: ['@typescript-eslint', 'jest', 'import'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/eslint-recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:jest/recommended',
    'plugin:jest/style',
    'prettier',
  ],
  ignorePatterns: ['/*.*', '/**/*.json'],
  rules: {
    // Boas Práticas
    'no-throw-literal': 'error', // https://eslint.org/docs/latest/rules/no-throw-literal
    'no-unused-expressions': 'off', // https://typescript-eslint.io/rules/no-unused-expressions
    '@typescript-eslint/no-unused-expressions': 'error', // https://typescript-eslint.io/rules/no-unused-expressions
    'no-lone-blocks': 'error', // https://eslint.org/docs/latest/rules/no-lone-blocks
    'no-extend-native': 'error', // https://eslint.org/docs/latest/rules/no-extend-native
    'no-eval': 'error', // https://eslint.org/docs/latest/rules/no-eval
    'no-alert': 'error', // https://eslint.org/docs/latest/rules/no-alert
    'default-case': 'error', // https://eslint.org/docs/latest/rules/default-case
    'no-unmodified-loop-condition': 'error', // https://eslint.org/docs/latest/rules/no-unmodified-loop-condition
    'no-constructor-return': 'error', // https://eslint.org/docs/latest/rules/no-constructor-return
    eqeqeq: 'error', // https://eslint.org/docs/latest/rules/eqeqeq
    'no-loop-func': 'off', // https://typescript-eslint.io/rules/no-loop-func
    '@typescript-eslint/no-loop-func': 'error', // https://typescript-eslint.io/rules/no-loop-func
    'no-var': 'error', // https://eslint.org/docs/latest/rules/no-var
    'prefer-const': 'error', // https://eslint.org/docs/latest/rules/prefer-const
    'no-console': 'error', // https://eslint.org/docs/latest/rules/no-console
    '@typescript-eslint/prefer-reduce-type-parameter': 'error', // https://typescript-eslint.io/rules/prefer-reduce-type-parameter
    '@typescript-eslint/explicit-function-return-type': 'error', // https://typescript-eslint.io/rules/explicit-function-return-type/
    '@typescript-eslint/no-require-imports': 'error', // https://typescript-eslint.io/rules/no-require-imports/
    '@typescript-eslint/promise-function-async': 'error', // https://typescript-eslint.io/rules/promise-function-async/
    '@typescript-eslint/no-explicit-any': 'error', // https://typescript-eslint.io/rules/no-explicit-any
    // "@typescript-eslint/no-non-null-assertion": "error", // https://typescript-eslint.io/rules/no-non-null-assertion -- Necessário habilitar strictNullChecks em tsconfig
    // "@typescript-eslint/no-unnecessary-condition": "error", // https://typescript-eslint.io/rules/no-unnecessary-condition -- Necessário habilitar strictNullChecks em tsconfig
    '@typescript-eslint/unbound-method': [
      'error',
      {
        ignoreStatic: true,
      },
    ], // https://typescript-eslint.io/rules/unbound-method/

    // Performance
    'no-await-in-loop': 'error', // https://eslint.org/docs/latest/rules/no-await-in-loop
    'no-return-await': 'off', // https://typescript-eslint.io/rules/return-await
    '@typescript-eslint/return-await': 'error', // https://typescript-eslint.io/rules/return-await
    '@typescript-eslint/consistent-type-exports': 'warn', // https://typescript-eslint.io/rules/consistent-type-exports
    '@typescript-eslint/consistent-type-imports': 'warn', // https://typescript-eslint.io/rules/consistent-type-imports

    // Legibilidade
    'spaced-comment': 'warn', // https://eslint.org/docs/latest/rules/spaced-comment
    'prefer-template': 'warn', // https://eslint.org/docs/latest/rules/prefer-template
    'prefer-spread': 'error', // https://eslint.org/docs/latest/rules/prefer-spread
    'prefer-object-spread': 'error', // https://eslint.org/docs/latest/rules/prefer-object-spread
    'object-shorthand': 'warn', // https://eslint.org/docs/latest/rules/object-shorthand
    'no-useless-call': 'error', // https://eslint.org/docs/latest/rules/no-useless-call
    'prefer-arrow-callback': 'warn', // https://eslint.org/docs/latest/rules/prefer-arrow-callback
    'no-useless-computed-key': 'warn', // https://eslint.org/docs/latest/rules/no-useless-computed-key
    'no-useless-concat': 'error', // https://eslint.org/docs/latest/rules/no-useless-concat
    'no-sequences': 'error', // https://eslint.org/docs/latest/rules/no-sequences
    'no-new-wrappers': 'error', // https://eslint.org/docs/latest/rules/no-new-wrappers
    'no-mixed-operators': 'error', // https://eslint.org/docs/latest/rules/no-mixed-operators
    'no-floating-decimal': 'warn', // https://eslint.org/docs/latest/rules/no-floating-decimal
    'no-empty-static-block': 'error', // https://eslint.org/docs/latest/rules/no-empty-static-block
    'max-params': ['error', 4], // https://eslint.org/docs/latest/rules/max-params
    'dot-notation': 'off', // https://typescript-eslint.io/rules/dot-notation
    '@typescript-eslint/dot-notation': 'warn', // https://typescript-eslint.io/rules/dot-notation
    'default-param-last': 'off', // https://typescript-eslint.io/rules/default-param-last
    '@typescript-eslint/default-param-last': 'error', // https://typescript-eslint.io/rules/default-param-last
    'default-case-last': 'error', // https://eslint.org/docs/latest/rules/default-case-last
    camelcase: 'off', // https://typescript-eslint.io/rules/naming-convention
    '@typescript-eslint/naming-convention': ['error', ...namingConventionsDefaults], // https://typescript-eslint.io/rules/naming-convention
    'no-new-native-nonconstructor': 'error', // https://eslint.org/docs/latest/rules/no-new-native-nonconstructor
    'no-implicit-coercion': 'error', // https://eslint.org/docs/latest/rules/no-implicit-coercion
    'no-nested-ternary': 'error', // https://eslint.org/docs/latest/rules/no-nested-ternary
    'no-else-return': 'warn', // https://eslint.org/docs/latest/rules/no-else-return
    'no-lonely-if': 'warn', // https://eslint.org/docs/latest/rules/no-lonely-if
    'no-return-assign': 'error', // https://eslint.org/docs/latest/rules/no-return-assign
    'no-unneeded-ternary': 'warn', // https://eslint.org/docs/latest/rules/no-unneeded-ternary
    'no-useless-return': 'warn', // https://eslint.org/docs/latest/rules/no-useless-return
    '@typescript-eslint/no-unused-vars': 'error', // https://typescript-eslint.io/rules/no-unused-vars
    '@typescript-eslint/no-redundant-type-constituents': 'error', // https://typescript-eslint.io/rules/no-redundant-type-constituents/
    '@typescript-eslint/array-type': [
      'warn',
      {
        default: 'array-simple',
      },
    ], // https://typescript-eslint.io/rules/array-type/
    '@typescript-eslint/class-literal-property-style': 'warn', // https://typescript-eslint.io/rules/class-literal-property-style
    '@typescript-eslint/consistent-generic-constructors': 'warn', // https://typescript-eslint.io/rules/consistent-generic-constructors
    '@typescript-eslint/consistent-indexed-object-style': 'warn', // https://typescript-eslint.io/rules/consistent-indexed-object-style
    '@typescript-eslint/no-confusing-non-null-assertion': 'error', // https://typescript-eslint.io/rules/no-confusing-non-null-assertion
    '@typescript-eslint/no-confusing-void-expression': 'warn', // https://typescript-eslint.io/rules/no-confusing-void-expression
    '@typescript-eslint/no-useless-empty-export': 'warn', // https://typescript-eslint.io/rules/no-useless-empty-export
    '@typescript-eslint/prefer-function-type': 'warn', // https://typescript-eslint.io/rules/prefer-function-type
    '@typescript-eslint/prefer-includes': 'error', // https://typescript-eslint.io/rules/prefer-includes
    '@typescript-eslint/prefer-optional-chain': 'error', // https://typescript-eslint.io/rules/prefer-optional-chain
    '@typescript-eslint/prefer-readonly': 'warn', // https://typescript-eslint.io/rules/prefer-readonly
    '@typescript-eslint/sort-type-constituents': 'warn', // https://typescript-eslint.io/rules/sort-type-constituents
    '@typescript-eslint/unified-signatures': 'warn', // https://typescript-eslint.io/rules/unified-signatures

    // Manutenibilidade
    complexity: ['error', 5], // https://eslint.org/docs/latest/rules/complexity

    // Prevenção de Erro
    'no-bitwise': 'error', // https://eslint.org/docs/latest/rules/no-bitwise
    'no-self-compare': 'error', // https://eslint.org/docs/latest/rules/no-self-compare
    'no-promise-executor-return': 'error', // https://eslint.org/docs/latest/rules/no-promise-executor-return
    'array-callback-return': 'error', // https://eslint.org/docs/latest/rules/array-callback-return
    'no-unreachable-loop': 'error', // https://eslint.org/docs/latest/rules/no-unreachable-loop
    'no-template-curly-in-string': 'error', // https://eslint.org/docs/latest/rules/no-template-curly-in-string
    'no-constant-binary-expression': 'error', // https://eslint.org/docs/latest/rules/no-constant-binary-expression
    '@typescript-eslint/no-base-to-string': 'error', // https://typescript-eslint.io/rules/no-base-to-string
    '@typescript-eslint/no-duplicate-enum-values': 'error', // https://typescript-eslint.io/rules/no-duplicate-enum-values
    '@typescript-eslint/no-dynamic-delete': 'error', // https://typescript-eslint.io/rules/no-dynamic-delete
    '@typescript-eslint/no-non-null-asserted-nullish-coalescing': 'error', // https://typescript-eslint.io/rules/no-non-null-asserted-nullish-coalescing
    '@typescript-eslint/prefer-for-of': 'error', // https://typescript-eslint.io/rules/prefer-for-of
    '@typescript-eslint/no-unsafe-declaration-merging': 'error', // https://typescript-eslint.io/rules/no-unsafe-declaration-merging
    '@typescript-eslint/no-invalid-void-type': 'error', // https://typescript-eslint.io/rules/no-invalid-void-type
    'import/no-duplicates': 'error', // https://github.com/import-js/eslint-plugin-import/blob/main/docs/rules/no-duplicates.md
  },
  overrides: [
    // Serverless configuration files
    {
      files: ['serverless/**/*.ts'],
      rules: {
        'no-template-curly-in-string': 'off',
      },
    },
    // Test Files
    {
      files: ['tst/**/*.ts', 'tst/**/*.test.ts'],
      env: {
        'jest/globals': true,
      },
      rules: {
        '@typescript-eslint/require-await': 'off', // https://typescript-eslint.io/rules/require-await/
      },
    },
  ],
};
