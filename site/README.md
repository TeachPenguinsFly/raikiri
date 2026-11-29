# raikiri docs site

The documentation site, built with [Starlight](https://starlight.astro.build).

```sh
cd site
npm ci
npm run dev       # http://localhost:4321/raikiri/
npm run build     # static site in dist/
```

Pages live in `src/content/docs`, the sidebar in `astro.config.mjs`, colours in `src/styles/theme.css`. The venue grid
reads `src/venues.json`, generated from the venue table in the project README.
