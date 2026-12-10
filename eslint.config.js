// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'design/*', 'node_modules/*', '.expo/*', 'supabase/*', 'coverage/*'],
  },
  {
    rules: {
      // Icon-only buttons must be labelled; the Press primitive asks for it.
      'react/no-unescaped-entities': 'off',
    },
  },
]);
