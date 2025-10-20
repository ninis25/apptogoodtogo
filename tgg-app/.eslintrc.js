module.exports = {
  root: true,
  extends: ['@react-native-community', 'plugin:react-native-a11y/all'],
  plugins: ['react-native-a11y'],
  env: { jest: true },
  rules: {
    // Allow dev logs in development only; CI should enforce no-console optionally
    'no-console': 'off',
  },
};


