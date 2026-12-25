# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.0.0](https://github.com/zhangzhengsmiling/ice/compare/v1.1.1...v2.0.0) (2026-12-26)


### Features

* switch TS/JS compilation to esbuild-loader
* use webpack 5 asset modules for images and fonts
* make ice.config.js optional and add examples/basic
* add jest unit tests and GitHub Actions CI
* add LICENSE, .nvmrc and npm `files`/`engines` metadata


### Bug Fixes

* fix resolve.extensions and Sass loader include
* fix CSS Modules configuration and dynamic config loading
* fix commander version flag conflict and curry implementation
* clone template over HTTPS in ice init


### BREAKING CHANGES

* requires Node.js >= 20.19
* removed babel-loader, cache-loader, file-loader, url-loader, img-loader, clean-webpack-plugin, friendly-errors-webpack-plugin and terser-webpack-plugin


### [1.1.1](https://github.com/zhangzhengsmiling/ice/compare/v1.1.0...v1.1.1) (2022-05-14)


### Bug Fixes

* path of package.json fix ([5475c58](https://github.com/zhangzhengsmiling/ice/commit/5475c58e80b9b32a95c6807c22ce29a0059ff578))

## [1.1.0](https://github.com/zhangzhengsmiling/ice/compare/v1.0.9...v1.1.0) (2022-05-12)


### Features

* add ci scripts ([a156ded](https://github.com/zhangzhengsmiling/ice/commit/a156ded0341274540d7472d33339ce5fbb3184a3))
* add scripts for engineered frontend ([3b7c3e9](https://github.com/zhangzhengsmiling/ice/commit/3b7c3e9986cacbb0208cfc42e69f8e604ba20849))
* eslint enhancement ([8afb1c8](https://github.com/zhangzhengsmiling/ice/commit/8afb1c8aca7f021af653e9963299f95f43d4eeec))


### Bug Fixes

* fix bug, dynamic import json file ([4a8a2e0](https://github.com/zhangzhengsmiling/ice/commit/4a8a2e0419e41441a5b319c7755f1ba726700eab))
* fix eslint ignore ([297c526](https://github.com/zhangzhengsmiling/ice/commit/297c52628c91a86bd6c7421c30455c0dc5e70129))

### [1.0.9](https://github.com/zhangzhengsmiling/ice/compare/v1.0.7...v1.0.9) (2022-03-30)


### Features

* add css-loader ([adb9012](https://github.com/zhangzhengsmiling/ice/commit/adb9012f82bc5f07527235aef1a9fa2909a2e0f1))


### Bug Fixes

* add css-loader ([5ab4663](https://github.com/zhangzhengsmiling/ice/commit/5ab466382d98a33b1834167696e1e5df42abcbfd))
* build error, webpack run twice ([477d839](https://github.com/zhangzhengsmiling/ice/commit/477d839f2cca7586fe5ecc3554d599ff6a3dec68))
* stats error infomation ([939271b](https://github.com/zhangzhengsmiling/ice/commit/939271b0d131faafe3274eaf2e9140f0d7a9a455))

### [1.0.8](https://github.com/zhangzhengsmiling/ice/compare/v1.0.7...v1.0.8) (2022-03-30)


### Features

* add css-loader ([adb9012](https://github.com/zhangzhengsmiling/ice/commit/adb9012f82bc5f07527235aef1a9fa2909a2e0f1))


### Bug Fixes

* add css-loader ([5ab4663](https://github.com/zhangzhengsmiling/ice/commit/5ab466382d98a33b1834167696e1e5df42abcbfd))
* build error, webpack run twice ([477d839](https://github.com/zhangzhengsmiling/ice/commit/477d839f2cca7586fe5ecc3554d599ff6a3dec68))
* stats error infomation ([939271b](https://github.com/zhangzhengsmiling/ice/commit/939271b0d131faafe3274eaf2e9140f0d7a9a455))

### [1.0.7](https://github.com/zhangzhengsmiling/ice/compare/v1.0.6...v1.0.7) (2022-02-28)

### 1.0.6 (2022-02-28)


### Features

* add command eslint ([80e1287](https://github.com/zhangzhengsmiling/ice/commit/80e12878f15c9028d1e9287d21f27fd3c7a2e8b5))
* add ext option for lint command ([6ad9f22](https://github.com/zhangzhengsmiling/ice/commit/6ad9f22bf4dcc984d859d89d6f504ed9a5532b2b))
* add file list params for zfer lint command ([624e922](https://github.com/zhangzhengsmiling/ice/commit/624e92289c2ef13ec50947d03bd580c87e35e71b))
* add initial script ([86a24d5](https://github.com/zhangzhengsmiling/ice/commit/86a24d52fba2c2dbd07f5139d913a82201c5a545))
* add webpack dev command and webpack build command ([286f11b](https://github.com/zhangzhengsmiling/ice/commit/286f11b6f764fe5510d06e5a5b21bc05dc0cd0c0))
* code style, lint fix ([fb998b0](https://github.com/zhangzhengsmiling/ice/commit/fb998b0b7bf3543a06e65b363a2ff6fba0329bcd))
* commit ([eab4fa1](https://github.com/zhangzhengsmiling/ice/commit/eab4fa1c73c66d6aa8cb64d0ab0aa565dc6292fe))
* eslint autofix ([eb7c395](https://github.com/zhangzhengsmiling/ice/commit/eb7c3956bbec134837400d1b4fd59149be3d8dee))
* eslint error display ([6cabea6](https://github.com/zhangzhengsmiling/ice/commit/6cabea6c35cc5895aeaca717caacc53c4ba0c83f))
* initial a project, zfer ([ef2c752](https://github.com/zhangzhengsmiling/ice/commit/ef2c7528d60a4b9dc55af06af8c0730107793ffa))
* node异步编程测试 ([4d16b8b](https://github.com/zhangzhengsmiling/ice/commit/4d16b8b3d7d42c64ea1060164c2a78d104ffc6be))
* support custom configuration of webpack ([977989f](https://github.com/zhangzhengsmiling/ice/commit/977989f8a3366300aa1863e976ff6d229124a2f9))
* update docs ([040f16e](https://github.com/zhangzhengsmiling/ice/commit/040f16e4b246b97de9227e0302ac698f18d57a79))
* utils, readAllFiles ([ce0b48f](https://github.com/zhangzhengsmiling/ice/commit/ce0b48f80d5aef4eacf8d4e100f10f4dac944254))
* webpack dev script ([616fcb4](https://github.com/zhangzhengsmiling/ice/commit/616fcb4501396719aa49c42bd4a23a6c77cc0e1e))
* zfer dev/ zfer build ([95d3556](https://github.com/zhangzhengsmiling/ice/commit/95d35566981e78d049f0e37ab1389af828196aec))


### Bug Fixes

* cp eslintrc.js to es dir;fix problem caused by process.cwd, replaced by __dirname ([1c88337](https://github.com/zhangzhengsmiling/ice/commit/1c883370e62f5df7f2b507616b31b745188706d8))
* ice lint, validate whether the path is abolute or relative before lint ([07ea318](https://github.com/zhangzhengsmiling/ice/commit/07ea318cb13594705710dcbf0a3444ba8917ab55))
* remove unusesless options ([3b0d0ae](https://github.com/zhangzhengsmiling/ice/commit/3b0d0aed27d6c5abc17cdc6a80b1c5988d834e90))
* script fix ([8ea5f0e](https://github.com/zhangzhengsmiling/ice/commit/8ea5f0ef7c17c3fbcf946e500361b505303af1bf))
