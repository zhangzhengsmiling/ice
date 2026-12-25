# ice

<a href="https://www.npmjs.com/package/@ice-age/ice"><img alt="npm" src="https://img.shields.io/npm/v/@ice-age/ice.svg?style=flat"></a>
<img alt="CI" src="https://github.com/zhangzhengsmiling/ice/actions/workflows/ci.yml/badge.svg">
<img alt="license" src="https://img.shields.io/badge/license-MIT-blue.svg">
<img alt="node" src="https://img.shields.io/badge/node-%3E%3D20.19-brightgreen.svg">

ENGLISH | [简体中文](./README-zhCN.md)

## Introduction

`ice` is a webpack-based dev toolkit for React projects. It bundles a sensible
default webpack configuration (TS/JS compilation, CSS / Less / Sass, CSS Modules,
images and fonts, dev server, lint) and exposes an optional `ice.config.js` so
you can extend or override anything webpack can do.

The goal is simple: create a demo or small project without copying
`webpack.config.js` around again and again.

## Features

- **Fast compilation** with [`esbuild-loader`](https://github.com/privatenumber/esbuild-loader)
  (TypeScript / TSX / JSX) instead of `babel-loader`.
- **Webpack 5 asset modules** for images and fonts (no more `file-loader` /
  `url-loader` / `img-loader`).
- **Styles ready to go**: CSS, CSS Modules, Less, Sass, with `mini-css-extract-plugin`
  in production and CSS minification enabled.
- **Webpack dev server** with overlay and HMR (`webpack-dev-server` 5).
- **Optional `ice.config.js`** (object or function) merged into the default config.
  `webpack-merge` is available for convenient merging.
- **CLI toolkits** for lint, project bootstrap (`init`) and engineering setup (`ci`).
- Requires **Node.js >= 20.19**.

> Note: TypeScript type checking is not performed during bundling (esbuild strips
> types). Run `tsc --noEmit` (or `tsc --watch`) in your project for type checking.

## Quick Start

```bash
yarn add @ice-age/ice -D
# or: npm i -D @ice-age/ice
```

Minimal project structure:

```text
.
├── public
│   ├── index.html
│   └── config
│       ├── config.dev.js      # optional
│       └── config.prod.js     # optional
├── src
│   └── index.tsx
├── package.json
└── ice.config.js              # optional, see below
```

`public/index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title><%= htmlWebpackPlugin.options.title %></title>
    <script src="<%= htmlWebpackPlugin.options.configPath %>"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
```

`ice.config.js` (optional, object or function):

```js
const path = require('path');
const { merge } = require('webpack-merge');

module.exports = (config) => {
  return merge(config, {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
  });
};
```

Run:

```bash
npx ice dev     # http://127.0.0.1:8000
npx ice build   # output to ./build
```

A complete example lives in [`examples/basic`](./examples/basic).

## Default configuration

| Item | Default |
| --- | --- |
| entry | `src/index.tsx` |
| output | `build/`, `[name].bundle.js` (dev) / `[name].bundle.[chunkhash:8].js` (prod), cleaned before build |
| resolve alias | `@` → `src` |
| resolve extensions | `.ts`, `.tsx`, `.js`, `.jsx`, `.json` |
| js / jsx | `esbuild-loader` (`jsx: automatic`, target `es2015`) |
| ts / tsx | `esbuild-loader` (target `es2015`) |
| css / less / sass | `css-loader` / `less-loader` / `sass-loader` + `mini-css-extract-plugin` |
| `*.module.css / less / scss / sass` | CSS Modules |
| images `png jpg jpeg gif webp` | webpack asset module, inline under 8KB, emitted to `assets/` |
| fonts & svg | webpack `asset/resource`, emitted to `assets/` |
| dev server | `127.0.0.1:8000` |
| build output | `public/imgs` → `build/imgs`, `public/config` → `build/config` |

## CLI

```text
ice dev                 start dev server
ice build               production build
ice lint [files...]     eslint wrapper, e.g. ice lint src --ext .ts
ice init <name>         bootstrap a project from the react-template
ice ci [options]        engineering toolkit: --husky --commitlint --commitizen --standard-version --test
```

Run `ice --help` or `ice <command> --help` for details.

## Upgrade notes (v2.0.0)

- **Node.js >= 20.19** is required.
- Compilation switched from `babel-loader` (+ `cache-loader`) to `esbuild-loader`.
  Babel-related dependencies were removed; `jsx: automatic` is enabled.
- Replaced `file-loader` / `url-loader` / `img-loader` with webpack 5 asset modules.
- Removed `clean-webpack-plugin` (uses `output.clean`), `friendly-errors-webpack-plugin`
  and the explicit `terser-webpack-plugin` (webpack's default minimizer is kept).
- Fixed `resolve.extensions` (missing dot in `jsx`), Sass rule `include`, CSS Modules
  `modules` option, dynamic `ice.config.js` loading, `commander` version flag conflict,
  `curry` implementation, and `ice init` now clones over HTTPS instead of SSH.
- `ice.config.js` is optional; missing file no longer throws.
- Added Jest tests, GitHub Actions CI, LICENSE and `examples/basic`.

## Development

```bash
yarn install
yarn build          # compile to es/
yarn typecheck      # tsc --noEmit
yarn lint           # lint src with ice lint
yarn test           # jest (ts-jest)
yarn build:example  # build examples/basic end-to-end
yarn test:e2e       # Playwright E2E against examples/basic (builds first)
```

See [`docs/ai-testing.md`](./docs/ai-testing.md) for the Playwright + MCP + AI workflow setup.

## License

[MIT](./LICENSE)
