const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Force Metro to resolve react-native-skia spec files to TypeScript sources
// This is required for React Native 0.81+ with the new architecture
const { resolve } = config.resolver;

config.resolver.resolve = (context, moduleName, platform) => {
  // Redirect Skia spec files from compiled JS to TypeScript source
  if (moduleName.includes('@shopify/react-native-skia') && moduleName.includes('specs')) {
    const tsPath = moduleName
      .replace('/lib/module/', '/src/')
      .replace('.js', '.ts');
    return resolve(context, tsPath, platform);
  }
  return resolve(context, moduleName, platform);
};

module.exports = config;
