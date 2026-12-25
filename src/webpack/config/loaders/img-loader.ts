import Rule from './Rule';

export const LOADER_IMG = Rule.of()
  .test(/\.(png|jpe?g|gif|webp)$/i)
  .type('asset')
  .parser({ dataUrlCondition: { maxSize: 8 * 1024 } })
  .generator({ filename: 'assets/[name].[contenthash:8][ext]' });
