import Rule from './Rule';

export const LOADER_FONT = Rule.of()
  .test(/\.(woff2?|eot|ttf|otf|svg)$/i)
  .type('asset/resource')
  .generator({ filename: 'assets/[name].[contenthash:8][ext]' });
