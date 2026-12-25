# ice example (basic)

A minimal React + TypeScript app built with `ice`.

## Usage

From the repository root:

```bash
yarn install
yarn build          # compile the ice CLI into es/
```

Then in this directory:

```bash
node ../../es/ice.js dev     # start dev server at http://127.0.0.1:8000
node ../../es/ice.js build   # production build into ./build
```

The example exercises TSX/JSX compilation (esbuild), CSS Modules, Less, Sass and
asset modules (SVG), plus `ice.config.js` customisation.
