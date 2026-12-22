# Next.js Practice

My Next.js learning repository: a small app-router app that lists three
study notes (routing, server vs client components, route handlers), each
note backed by working code in this repo, plus a JSON health endpoint.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; the note pages are pre-rendered
```

## Structure

```text
app/layout.js            shell + metadata
app/page.js              home: list of notes
app/notes/[slug]/page.js dynamic note page (generateStaticParams)
app/api/health/route.js  GET /api/health -> {"ok":true}
app/notes-data.js        the notes themselves
examples/README.md       pattern notes pointing at the code above
```

Deploy: Vercel, framework preset Next.js, root = repository root,
build `npm run build`. No environment variables needed.

## Author

**Raju Sharma** — B.Tech CSE '27, Delhi, India

- LinkedIn: [linkedin.com/in/rajukumarlinkd](https://www.linkedin.com/in/rajukumarlinkd)
- Portfolio: [devraju.netlify.app](https://devraju.netlify.app)
- GitHub: [@rajusharmadata](https://github.com/rajusharmadata)
