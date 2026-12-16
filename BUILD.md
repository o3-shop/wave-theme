# Building the Wave theme assets

The CSS and JS bundles in `out/wave/src/` are generated from `build/` with Grunt.
Node 20 is required (the shop-ce dev container ships it).

```bash
npm ci          # reproducible install from package-lock.json
npm run build   # = grunt build; rewrites out/wave/src/{css,js,fonts}
```

Commit the regenerated `out/` together with any change to `build/`, `package.json` or `package-lock.json`.
`grunt` (default task) builds once and then watches `build/` and `tpl/` for changes.

Pipeline: dart-sass (`grunt-sass`) -> autoprefixer + media-query merge (postcss) -> cssmin; uglify for the JS bundle.

## Dependencies

- `dependencies` are the libraries bundled into `out/` (jQuery, Bootstrap, Popper). Check them with `npm audit --omit=dev`; shop-ce's `./docker.sh test` runs exactly that.
- `devDependencies` are build tooling only and never shipped. `npm audit` still reports advisories in `glob` / `minimatch` (pulled in by grunt itself); there is no patched grunt release.
