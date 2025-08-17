const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);
  
  // Use custom entry point
  config.entry = './index.web.js';
  
  // Add polyfills for web support
  if (!config.resolve) {
    config.resolve = {};
  }
  
  if (!config.resolve.alias) {
    config.resolve.alias = {};
  }
  
  config.resolve.alias = {
    ...config.resolve.alias,
    'react-native$': 'react-native-web',
    'react-native-linear-gradient': 'expo-linear-gradient',
    'fbjs/lib/invariant': require.resolve('fbjs/lib/invariant'),
    'fbjs/lib/warning': require.resolve('fbjs/lib/warning'),
  };

  return config;
};
