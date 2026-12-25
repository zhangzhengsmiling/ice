import webpack from 'webpack';
import WebpackDevServer from 'webpack-dev-server';

import getConfig, { EnumEnvironment } from './config/webpack.config';
const MODE = EnumEnvironment.DEVELOPMENT;

const dev = async () => {
  const { devServer, ...rest } = await getConfig(MODE);
  const compiler = webpack({ ...rest, mode: MODE });
  const server = new WebpackDevServer(devServer, compiler);
  await server.start();
};

export default dev;
