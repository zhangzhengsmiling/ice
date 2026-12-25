# ice

<a href="https://www.npmjs.com/package/@ice-age/ice"><img alt="npm" src="https://img.shields.io/npm/v/@ice-age/ice.svg?style=flat"></a>
<img alt="CI" src="https://github.com/zhangzhengsmiling/ice/actions/workflows/ci.yml/badge.svg">
<img alt="license" src="https://img.shields.io/badge/license-MIT-blue.svg">
<img alt="node" src="https://img.shields.io/badge/node-%3E%3D20.19-brightgreen.svg">

[ENGLISH](./README.md) | 简体中文

## 简介

`ice` 是一个基于 webpack 的 React 项目开发工具集。它内置了一套开箱即用的 webpack 配置
（TS/JS 编译、CSS / Less / Sass、CSS Modules、图片与字体、dev server、lint），并暴露可选的
`ice.config.js`，让你可以像写普通 webpack 配置一样扩展或覆盖它。

目标很简单：写 demo 或小项目时，不用再一遍遍复制 `webpack.config.js`。

## 特性

- **更快的编译**：TS/TSX/JSX 使用 [`esbuild-loader`](https://github.com/privatenumber/esbuild-loader)，
  不再依赖 `babel-loader`。
- **Webpack 5 Asset Modules** 处理图片和字体（移除 `file-loader` / `url-loader` / `img-loader`）。
- **样式开箱即用**：CSS、CSS Modules、Less、Sass，生产环境自动抽取并压缩 CSS。
- **Webpack Dev Server 5**：支持 HMR、错误 overlay。
- **可选的 `ice.config.js`**（对象或函数），会与默认配置合并；可直接使用 `webpack-merge`。
- **CLI 工具集**：lint、初始化项目 `init`、工程化配置 `ci`。
- 要求 **Node.js >= 20.19**。

> 注意：打包过程不做 TS 类型检查（esbuild 只去除类型）。请在项目中运行 `tsc --noEmit`
> 或 `tsc --watch` 做类型校验。

## 快速开始

```bash
yarn add @ice-age/ice -D
# 或 npm i -D @ice-age/ice
```

最小项目结构：

```text
.
├── public
│   ├── index.html
│   └── config
│       ├── config.dev.js      # 可选
│       └── config.prod.js     # 可选
├── src
│   └── index.tsx
├── package.json
└── ice.config.js              # 可选，见下方
```

`public/index.html`：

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

`ice.config.js`（可选，支持对象或函数）：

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

运行：

```bash
npx ice dev     # http://127.0.0.1:8000
npx ice build   # 产物输出到 ./build
```

完整示例见 [`examples/basic`](./examples/basic)，覆盖了 TSX、CSS Modules、Less、Sass、SVG 与自定义配置。

## 默认配置

| 项目 | 默认值 |
| --- | --- |
| 入口 | `src/index.tsx` |
| 输出 | `build/`，开发环境 `[name].bundle.js` / 生产环境 `[name].bundle.[chunkhash:8].js`，构建前自动清理 |
| resolve alias | `@` → `src` |
| resolve extensions | `.ts`、`.tsx`、`.js`、`.jsx`、`.json` |
| js / jsx | `esbuild-loader`（`jsx: automatic`，target `es2015`） |
| ts / tsx | `esbuild-loader`（target `es2015`） |
| css / less / sass | `css-loader` / `less-loader` / `sass-loader` + `mini-css-extract-plugin` |
| `*.module.css / less / scss / sass` | CSS Modules |
| 图片 `png jpg jpeg gif webp` | webpack asset module，8KB 以下内联，产物在 `assets/` |
| 字体与 svg | webpack `asset/resource`，产物在 `assets/` |
| dev server | `127.0.0.1:8000` |
| 静态拷贝 | `public/imgs` → `build/imgs`，`public/config` → `build/config` |

## CLI

```text
ice dev                 启动开发服务器
ice build               生产构建
ice lint [files...]     eslint 封装，例如 ice lint src --ext .ts
ice init <name>         基于 react-template 初始化项目
ice ci [options]        工程化配置：--husky --commitlint --commitizen --standard-version --test
```

执行 `ice --help` 或 `ice <command> --help` 查看详情。

## 升级说明（v2.0.0）

- 要求 **Node.js >= 20.19**。
- 编译从 `babel-loader`（+ `cache-loader`）切换为 `esbuild-loader`，移除 Babel 相关依赖，
  并开启 `jsx: automatic`。
- 用 webpack 5 asset modules 替换 `file-loader` / `url-loader` / `img-loader`。
- 移除 `clean-webpack-plugin`（改用 `output.clean`）、`friendly-errors-webpack-plugin`，
  以及显式的 `terser-webpack-plugin`（保留 webpack 默认压缩器）。
- 修复 `resolve.extensions`（`jsx` 缺少点号）、Sass 规则 `include`、CSS Modules 的 `modules`
  配置、`ice.config.js` 动态加载、`commander` 版本参数冲突、`curry` 实现；`ice init` 改为使用
  HTTPS 克隆（不再依赖 SSH）。
- `ice.config.js` 变为可选，缺失时不再报错。
- 新增 Jest 单元测试、GitHub Actions CI、LICENSE 与 `examples/basic`。

## 本地开发

```bash
yarn install
yarn build          # 编译到 es/
yarn typecheck      # tsc --noEmit
yarn lint           # 使用 ice lint 检查 src
yarn test           # jest (ts-jest)
yarn build:example  # 端到端构建 examples/basic
yarn test:e2e       # 对 examples/basic 运行 Playwright E2E（会先 build）
```

更多 Playwright + MCP + AI 测试配置见 [`docs/ai-testing.md`](./docs/ai-testing.md)。

## License

[MIT](./LICENSE)
