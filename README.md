# stevechua-site

The Steve Chua website (stevechua.net), built by Give Web Design. It's a single unified site: the main site covers executive coaching and leadership, and a faith/ministry section lives at `/faith`. It replaces the Squarespace sites at stevechua.net and stevechuaintl.com.

- Stack: Next.js + Tailwind on Vercel. The code is written by Grok Build in the grok.com chat "Steve Chua - stevechua.net".
- Content: `content/` (pages, MDX articles, data) and `public/images/`.
- Articles: add `content/articles/<slug>.mdx` with frontmatter. `glass: plain` publishes to /blog, and `glass: stained` publishes to /faith.
- Indexing stays off until `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- The build spec is `handoff/BUILD-BRIEF.md` on branch `content/initial-pack`.
