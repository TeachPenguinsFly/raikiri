# raikiri docs site

The documentation site, built with [Fumadocs](https://fumadocs.dev) on Next.js and exported as static HTML.

```sh
cd site
npm ci
npm run dev       # http://localhost:3000/raikiri
npm run build     # static site in out/
```

Pages live in `content/docs` with `meta.json` files for the sidebar, the landing page in `app/(home)/page.tsx`, colours
in `app/global.css`. The venue grid reads `lib/venues.json`, generated from the venue table in the project README.
