// Shared data for the notes pages — a plain module imported by server
// components, which is the simplest form of "data fetching" in Next.js.
export const notes = [
  { slug: "routing", title: "App-router routing", summary: "Folders are routes; page.js is the leaf, layout.js wraps children.",
    body: "In the app router every folder under app/ is a URL segment. page.js makes the segment public, layout.js wraps nested pages, and [slug] folders capture a dynamic segment that arrives as the params prop." },
  { slug: "server-and-client", title: "Server vs client components", summary: "Server by default; add 'use client' only where interactivity is needed.",
    body: "Components render on the server unless the file starts with 'use client'. Keep data reading in server components and push buttons/forms that need state into small client components." },
  { slug: "route-handlers", title: "Route handlers (API routes)", summary: "route.js exports GET/POST functions returning a Response.",
    body: "app/api/health/route.js in this repo is a working example: it exports an async GET that returns Response.json(...). The same pattern handles POST bodies with await request.json()." },
];
