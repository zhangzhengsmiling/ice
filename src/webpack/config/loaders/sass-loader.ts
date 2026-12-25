import path from 'path';
import Rule from './Rule';
import { loader } from '../plugins/plugin-mini-css-extract';
const cwd = process.cwd();

export const LOADER_SASS = Rule.of()
  .test(/\.(scss|sass)$/)
  .exclude(/\.module\.(scss|sass)$/)
  .include(path.resolve(cwd, 'src'))
  .use({ loader: 'sass-loader' })
  .use({ loader: 'css-loader' })
  .use({ loader });

export const LOADER_SASS_MODULE = Rule.of()
  .test(/\.module\.(scss|sass)$/)
  .include(path.resolve(cwd, 'src'))
  .use({ loader: 'sass-loader' })
  .use({
    loader: 'css-loader',
    options: {
      modules: { namedExport: false },
    },
  })
  .use({ loader });
