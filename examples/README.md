# Snippets

The runnable app is in `../app`. These notes collect the patterns it uses:

- **Layout + page** — `app/layout.js` renders the shell, `app/page.js` the home route.
- **Dynamic route** — `app/notes/[slug]/page.js` with `generateStaticParams`
  so the three notes are pre-rendered at build time.
- **Route handler** — `app/api/health/route.js` returns JSON; try
  `curl localhost:3000/api/health` while `npm run dev` is running.
- **Metadata** — exported `metadata` object in `app/layout.js` sets the title.
