# Grok Build turn: Steve Chua, stevechua.net

You are in the grok.com chat **Steve Chua - stevechua.net** (Build mode). Repo: `https://github.com/brettkmoore/stevechua-site`.

1. `git fetch origin && git checkout content/initial-pack`. Read `handoff/BUILD-BRIEF.md` fully. It is the spec.
2. Create or switch to `main` from this branch, keeping `content/` and `public/` as they are. Do not rewrite migrated copy except where the brief says to rewrite (titles/meta, the business-first bio, and the home hero).
3. Scaffold **Next.js (App Router, TypeScript) + Tailwind** at the repo root and build every route in brief §4. That includes the MDX pipeline over all 207 articles with `glass: plain | stained` and the `isLive()` publish rule (status + publishDate; non-live articles 404 and stay out of lists, RSS and sitemap, §5), separate RSS feeds for /blog and /faith, the sitemap, and robots controlled by `NEXT_PUBLIC_ALLOW_INDEXING` (default noindex, §3).
   - Also build: the Resources tabs (Leadership / Spiritual), the audiobook buy button from `NEXT_PUBLIC_STRIPE_AUDIOBOOK_LINK` with the Audible/Amazon fallback (§6), Person/Book/BlogPosting JSON-LD (§7), redirects from `content/data/redirects.json` (§8), and the contact/newsletter route (§9).
4. Add `.env.example` listing every env var by name only. Do not put any real keys anywhere.
5. Put no DRAFT, review or coming-soon badges anywhere. Make no DNS or domain changes, and create no Stripe objects.
6. Run `npm install && npm run build`. Fix every error until the build passes. Also run `npm run lint` if it is configured.
7. Commit as `GWD Build` with a clear message. Before pushing, `git rm -r handoff/` so the handoff folder is deleted on `main`. Then push `main`.
8. Reply with: the commit SHA, the route list, the build output summary, the env vars the site expects, and anything you could not finish.
