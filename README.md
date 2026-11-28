# oms-website

The website for [Oh My Soup](https://github.com/Oh-My-Soup/oh-my-soup), a terminal coding agent. SvelteKit prerenders every page to static HTML, and Pagefind indexes the docs for search.

## Develop

Requires [Bun](https://bun.sh).

```sh
bun install
bun run dev          # http://localhost:5173
bun run build        # static site in build/, with the search index
bun run preview      # serve build/ at http://localhost:4173
bun run check:types  # svelte-check
```

Docs search needs the Pagefind index, so it works in `preview`, not in `dev`.

## Layout

| Path | Contents |
|---|---|
| `src/routes/` | Pages: landing, `/docs/`, `/changelog/`, `sitemap.xml` |
| `src/lib/data/` | Landing page copy, install commands, tool list |
| `src/lib/site.ts` | Project links and the provider count |
| `content/guides/` | One short guide per docs page; the path is the URL |
| `src/lib/docs/nav.ts` | Docs sidebar order |
| `static/` | Logo, screenshot, provider marks, `_redirects`, `_headers` |
| `CHANGELOG.md` | Rendered at `/changelog/` |

## Docs guides

Each file in `content/guides/` becomes `/docs/<path>/`. The first heading is the page title and the first paragraph is its description in the index. Pages not listed in `nav.ts` appear under **Internals**.

## Deploy

`bun run build` writes a static site to `build/`. It targets Cloudflare Pages: `static/_redirects` sends `/install` and `/install.ps1` to the install scripts, and `static/_headers` sets caching and security headers.

## License

MIT
