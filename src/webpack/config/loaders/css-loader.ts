import path from 'path';
import { loader } from '../plugins/plugin-mini-css-extract';
import Rule from './Rule';
const cwd = process.cwd();

export const LOADER_CSS_MODULE = Rule.of()
  .test(/\.module\.css$/)
  .include(path.resolve(cwd, 'src'))
  .use({
    loader: 'css-loader',
    options: {
      modules: { namedExport: false },
    },
  })
  .use({ loader });

export const LOADER_CSS = Rule.of()
  .test(/\.css$/)
  .exclude(/\.module\.css$/)
  .include(path.resolve(cwd, 'src'))
  .use({ loader: 'css-loader' })
  .use({ loader });
