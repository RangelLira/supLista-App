module.exports = {
  root: true,
  extends: '@react-native',
  rules: {
    // Text/TextInput vêm de src/components/AppText (limite de escala de fonte).
    'no-restricted-imports': ['error', {
      paths: [{
        name: 'react-native',
        importNames: ['Text', 'TextInput'],
        message: "Use Text/TextInput de src/components/AppText (limita a fonte grande do sistema).",
      }],
    }],
  },
  overrides: [{ files: ['__tests__/**'], rules: { 'no-restricted-imports': 'off' } }],
};
