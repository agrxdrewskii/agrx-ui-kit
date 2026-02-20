module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'react-native-unistyles/plugin',
        {
          // Process all files under src/ (components, stores, theme, etc.)
          root: 'src',
          // Also process route files in app/ that use StyleSheet or theme
          autoProcessPaths: ['app'],
        },
      ],
    ],
  };
};
