const reactNativePreset = require('@react-native/jest-preset');

module.exports = {
  preset: '@react-native/jest-preset',
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
    '^.+\\.(bmp|gif|jpg|jpeg|mp4|png|psd|svg|webp)$':
      reactNativePreset.transform[
        '^.+\\.(bmp|gif|jpg|jpeg|mp4|png|psd|svg|webp)$'
      ],
  },
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation)/)',
  ],
};
