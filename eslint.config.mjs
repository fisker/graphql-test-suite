import fiskerEslintConfig from '@fisker/eslint-config'

export default [
  {
    ignores: ['data/*', '.cache/*'],
  },
  ...fiskerEslintConfig,
  {
    rules: {'unicorn/max-nested-calls': 'off'},
  },
]
