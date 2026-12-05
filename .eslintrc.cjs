module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true } },
  settings: {
    react: { version: '18.3' },
    'import/resolver': { node: { extensions: ['.js', '.jsx'] } },
  },
  extends: ['airbnb', 'airbnb/hooks'],
  ignorePatterns: ['dist/', 'node_modules/', 'coverage/'],
  rules: {
    // Function components use default parameters; defaultProps is deprecated for them in React 18.3.
    'react/require-default-props': ['error', { functions: 'defaultArguments' }],
    // Styling lives in CSS Modules only.
    'react/forbid-dom-props': ['error', { forbid: ['style'] }],
    'react/forbid-component-props': ['error', { forbid: ['style'] }],
  },
  overrides: [
    {
      files: ['vite.config.js', '**/*.test.{js,jsx}', 'src/test/**'],
      env: { node: true },
      rules: { 'import/no-extraneous-dependencies': ['error', { devDependencies: true }] },
    },
  ],
};
