const antfu = require('@antfu/eslint-config').default;

module.exports = antfu(
  {
    markdown: false,
    stylistic: {
      semi: true,
    },
  },
  {
    rules: {
      'import/first': 'off',
      'no-alert': 'off',
      'no-unused-expressions': 'off',
      'no-unused-vars': 'off',
      'no-use-before-define': 'off',
      'prefer-const': 'off',
      'style/member-delimiter-style': ['error', {
        multiline: { delimiter: 'semi', requireLast: true },
        singleline: { delimiter: 'semi', requireLast: false },
      }],
      'ts/ban-ts-comment': 'off',
      'ts/ban-types': 'off',
      'ts/consistent-type-definitions': 'off',
      'ts/no-namespace': 'off',
      'ts/no-require-imports': 'off',
      'ts/no-unused-vars': 'off',
      'unused-imports/no-unused-vars': 'off',
    },
  },
);
