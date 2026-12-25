import path from 'path';
import Rule from './Rule';
const cwd = process.cwd();

export const LOADER_TS = Rule.of()
  .test(/\.ts$/)
  .include(path.resolve(cwd, 'src'))
  .use({
    loader: 'esbuild-loader',
    options: {
      loader: 'ts',
      target: 'es2015',
    },
  });

export const LOADER_TSX = Rule.of()
  .test(/\.tsx$/)
  .include(path.resolve(cwd, 'src'))
  .use({
    loader: 'esbuild-loader',
    options: {
      loader: 'tsx',
      jsx: 'automatic',
      target: 'es2015',
    },
  });
