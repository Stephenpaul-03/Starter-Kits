module.exports = function (api) {
  api.cache(true);

  let tamaguiBabelPlugin;
  try {
    tamaguiBabelPlugin = require.resolve('@tamagui/babel-plugin');
  } catch {
    tamaguiBabelPlugin = null;
  }

  return {
    presets: ['babel-preset-expo'],

    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],

          alias: {
            '@': './',
          },
        },
      ],
      ...(tamaguiBabelPlugin
        ? [
            [
              tamaguiBabelPlugin,
              {
                config: './tamagui.config.ts',
                components: ['tamagui'],
              },
            ],
          ]
        : []),
      'react-native-worklets/plugin',
    ],
  };
};
