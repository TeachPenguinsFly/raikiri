# raikiri docs site

The documentation site, built with [Fumadocs](https://fumadocs.dev) on Next.js and exported as static HTML.

```sh
cd site
npm ci
npm run dev       # http://localhost:3000/raikiri
npm run build     # static site in out/
```

Pages live in `content/docs` with `meta.json` files for the sidebar, colours
in `app/global.css`.
