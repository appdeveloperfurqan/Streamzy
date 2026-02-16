module.exports = function (api) {
  api.cache(true);
  let plugins = [];

  plugins.push('react-native-worklets/plugin');
  plugins.push([
    'module-resolver',
    {
      root: ['./'],
      alias: {
        '@components': './app/components',
        '@screens': './app/screens',
        '@store': './app/store',
        '@theme': './app/theme',
        '@navigation': './app/navigation',
        '@utils': './app/utils',
        '@constants': './app/constants',
        '@hooks': './app/hooks',
        '@types': './app/types',
        '@core': './app/core',
        '@': './',
      },
    },
  ]);

  return {
    presets: ['babel-preset-expo'],

    plugins,
  };
};
