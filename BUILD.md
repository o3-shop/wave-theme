# Building the Wave theme assets

The CSS and JS bundles in `out/wave/src/` are generated from `build/` with Grunt.
Node 20 or newer is required (the shop-ce dev container ships Node 22; the output is byte-identical).

```bash
npm ci          # reproducible install from package-lock.json
npm run build   # = grunt build; rewrites out/wave/src/{css,js,fonts}
```

Commit the regenerated `out/` together with any change to `build/`, `package.json` or `package-lock.json`.
`grunt` (default task) builds once and then watches `build/` and `tpl/` for changes.

Pipeline: dart-sass (`grunt-sass`) -> autoprefixer + media-query merge (postcss) -> cssmin; uglify for the JS bundle.

## Dependencies

- `dependencies` are the libraries bundled into `out/` (jQuery, the jQuery UI widget factory (`jquery-ui`, only `ui/version.js` + `ui/widget.js`), Bootstrap incl. Popper via `bootstrap.bundle.js`). Check them with `npm audit --omit=dev`. Once o3-shop/shop-ce#398 is merged, shop-ce's `./docker.sh test-all` (and `test-all-coverage`) runs exactly that for Wave.
- `devDependencies` are build tooling only and never shipped. `npm audit` still reports advisories in `glob` / `minimatch` (pulled in by grunt itself); there is no patched grunt release.
