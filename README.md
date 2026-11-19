# stevechua-site

The Steve Chua website (stevechua.net), built by Give Web Design. One site: executive coaching and leadership in the main navigation, with faith and ministry at `/faith`. It replaces the Squarespace sites at stevechua.net and stevechuaintl.com.

- Stack: Next.js (App Router) + Tailwind, deployed on Vercel.
- Content: `content/` (pages, MDX articles, data) and `public/images/`.
- Articles: `content/articles/<slug>.mdx`. `glass: plain` publishes to `/blog`. `glass: stained` publishes to `/faith`. An article is live when `status` is `published` or `scheduled` and `publishDate` is today or earlier in America/Los_Angeles.
- Indexing stays off until `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- Env names are listed in `.env.example`. Do not commit keys.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run lint
```
