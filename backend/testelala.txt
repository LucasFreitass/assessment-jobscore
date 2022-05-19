export const presets = [
  [
    '@babel/preset-env',
    {
      targets: {
        node: 'current'
      }
    }
  ],
  '@babel/preset-typescript'
];
export const plugins = [];
export const ignore = [
  '**/*.spec.ts'
];