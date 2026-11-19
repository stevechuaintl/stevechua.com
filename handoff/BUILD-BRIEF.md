# BUILD-BRIEF: Steve Chua, stevechua.net (one unified site)

Prepared by GWD Primary, 2026-11-19 (ET). Client: Steve Chua (Give Web Design). Goal: launch the weekend of Nov 21-22, 2026.
Grok chat: **Steve Chua - stevechua.net** (Give Web Design project). Repo: `brettkmoore/stevechua-site`. Source content branch: `content/initial-pack`.

## 1. What we are building
One site on **stevechua.net**. It replaces two Squarespace sites:
- **stevechua.net**: the current faith/ministry site ("stained glass"). Its blog posts are faith articles. It sells the *Free To Be Me* book and Identity Encounter resources.
- **stevechuaintl.com**: the executive coaching site ("plain glass"). It has the coaching pages and the podcast, and its Squarespace SSL is broken. Later it will 301 to stevechua.net through the host-based rules in `content/data/redirects.json`. Those rules stay inert until Brett approves attaching the domain.

The new site **leads with executive life and leadership coaching (plain glass)**. Faith content is not hidden. It gets its own real, crawlable section at **/faith**. That section is **not in the main menu**; it is linked from the About bio and the footer.

Rebrand, don't copy. Keep **all** of Steve's content and every article, and give the site a fresh, modern design. The structure may still change, so keep the paths, nav and glass routing in `content/data/site.config.json` rather than hard-coding them.

## 2. Stack and rules
- Next.js (App Router, TypeScript) + Tailwind CSS, deployed on Vercel. No database. Content comes from files.
- MDX articles go through `gray-matter` + `next-mdx-remote/rsc` (or `@next/mdx`). Validate frontmatter with zod, and fail the build on invalid frontmatter.
- `npm run build` must pass.
- Don't put any "DRAFT", "needs review", "coming soon" or other review badge, banner or label anywhere.
- No live keys. Do not create Stripe objects. Everything payment-related is a placeholder env/config value.
- No DNS, domain or Search Console changes.
- Bots commit only `content/`, `public/` and handoff docs. Grok Build writes the code.
- Design reference: the GWD personal-brand direction (marieforleo.com-level structure, spacing, type scale, hero composition and card styles), recreated in our own code. Never copy her assets or text.
  - `bestknownbrand/chuckproudfit-site` (Chuck Proudfit, Steve's InsightOut co-founder) is a sibling site in this template family. Use it for section ideas only, since it is Vite/TanStack, not Next.js.

## 3. Indexing switch (one flag)
`NEXT_PUBLIC_ALLOW_INDEXING` defaults to unset/false.
- **When false:** `app/robots.ts` returns `Disallow: /` for all agents. The root metadata sets `robots: { index: false, follow: false }`, and `next.config` headers add `X-Robots-Tag: noindex, nofollow`.
- **When `true`:** robots allows all and points to `/sitemap.xml`, and the meta and header are removed.
- Launch is a one-variable change on Vercel Production.

## 4. Sitemap and routes
| Route | Purpose | Main source content |
|---|---|---|
| `/` | Plain-glass home. Hero: "Transform Your Life. Transform Your World." Coaching focuses, testimonial, podcast strip, Featured articles (`featured: true`) + latest live plain articles, Resources teaser, newsletter, contact CTA | `content/pages/intl-index.md` (primary), `net-index.md` (mission paragraph, rewritten for a business audience) |
| `/coaching` | Executive coaching: who it's for, the 8 coaching focuses, `#approach` (the three pillars from Philosophy), testimonials, `#work-with-steve` (legacy packages; see open items), InsightOut section, "Book a free 30-min chat" CTA | `intl-philosophy.md`, `intl-index.md`, `net-coaching.md`, `intl-get-started*.md` |
| `/about` | Unified bio, business-first. Include his background as founding pastor of Life as One Church (Claremont, CA) with Barbara, plus counseling and nonprofit leadership since 1993, with a "Learn more about Steve's faith and ministry →" link to `/faith`. Photos | `intl-about.md`, `net-about.md` |
| `/podcast` | **Transformational Leadership: From the Insight Out** (formerly *Transform Your Life with Steve and Pete*). Episode list from Buzzsprout RSS `https://feeds.buzzsprout.com/1926993.rss` (209 episodes as of Nov 19; fetch at build time with `revalidate: 86400`). Apple, Spotify and Buzzsprout links. Optional donation block | `intl-podcast.md`, `net-podcast.md`, `site.config.json` |
| `/blog`, `/blog/[slug]`, `/blog/category/[slug]` | Leadership articles: **only live `glass: plain`**, with category chips. RSS at `/blog/rss.xml` | `content/articles/*.mdx` |
| `/faith` | Faith and ministry hub: "Transform the heart to transform the world" mission (from the old home page), ministry bio, *Free To Be Me* feature, Identity Encounter, Listening Prayer Meditation video, then the feed of **`glass: stained`** articles. RSS at `/faith/rss.xml` | `net-index.md`, `net-about.md`, `net-free-to-be-me.md`, `net-resources.md` |
| `/faith/[slug]` | Stained article pages (all 13 legacy blog posts) | `content/articles/*.mdx` |
| `/resources` | Store/resources with two tabs: **Leadership Resources** (plain) and **Spiritual Resources** (stained). Tabs are real links (`/resources/leadership`, `/resources/spiritual`), so each is crawlable. The Leadership tab is built to take future secular books | `content/data/products.json` |
| `/resources/spiritual/free-to-be-me` | Book + **audiobook purchase** (see §6), endorsements, Listening Prayer Meditation embed (YouTube `TgTTMiHz5OI`) | `net-free-to-be-me.md`, `testimonials.json` |
| `/resources/spiritual/identity-encounter-*` | Online course ($75), DVD set ($39.99, was $75), workbook ($14.99, was $22) | `net-resources*.md`, `products.json` |
| `/resources/leadership/thinking-wavelength-assessment` | Free assessment. Transcribe the graphic into an accessible table and keep the image | `products.json`, `/images/intl/Screen-Shot-2024-10-09-at-8.01.11-PM.png` |
| `/contact` | Contact form + newsletter signup + socials | `intl-contact.md`, `net-contact.md` |
| `/sitemap.xml`, `/blog/rss.xml`, `/faith/rss.xml` | Auto-generated from routes and **live** articles only (§5) | |

Main nav comes from `site.config.json`: Coaching, About, Podcast, Blog, Resources, Contact, plus a CTA. The footer adds **Faith & Ministry** (/faith).

Mobile-first. Accessible: alt text, focus states, contrast AA. Lighthouse 90+.

## 5. Article pipeline (207 articles; bots publish and drip)
- **Files:** `content/articles/<slug>.mdx`, 207 in total, all validated: every one compiles with @mdx-js/mdx and has the required frontmatter.
  - **194 plain-glass leadership articles** from Steve's "Leadership Blogs Podcasts Edition.zip", each with a `category` (one of the 12 topics).
  - **13 stained-glass faith articles**, the legacy stevechua.net/blog posts with `category: "Faith"`.
- **Frontmatter schema** (validate with zod; the build fails on invalid data):
```yaml
title: "..."              # required
slug: "..."               # required, unique, kebab-case
publishDate: "YYYY-MM-DD" # required
status: "published"       # required: published | scheduled | unlisted | draft
glass: "plain"            # required: plain -> /blog ; stained -> /faith
category: "Trust, Relationships, and Connection"  # plain: one of 12 topics; stained: "Faith"
author: "Steve Chua"
excerpt: "..."            # meta description and cards
featured: true            # optional; starter set, used for the home "Featured" row
heroImage: "/images/..."  # optional (stained posts have one; plain posts use a category-styled card)
tags: [...]               # optional
series: {name, part}      # optional (Culture Series, parts 3-12)
titleOptions: [...]       # optional, alternate titles from Steve's doc (not rendered)
pullQuotes: [...]         # optional, render as styled pull quotes / share cards
glassNote: "..."          # optional, internal (not rendered)
source: {...}             # optional, internal provenance (not rendered)
legacyUrl: "..."          # optional
canonical: "..."          # optional override
```
- **Visibility rule (one function, `isLive(article, now)`):** live when `status` is `published` or `scheduled` **and** `publishDate <= today` (America/Los_Angeles).
  - Not-live articles return 404 (`notFound()`). They never appear in lists, category pages, RSS or `sitemap.xml`, and they are not in `generateStaticParams`.
  - `unlisted` renders with noindex and is excluded from lists, RSS and sitemap. `draft` never renders.
- **Drip without code changes:**
  - The article route uses `dynamicParams = true` + `revalidate = 3600`.
  - `/blog`, `/faith`, category pages, both RSS feeds and `sitemap.xml` use `revalidate = 3600`, so scheduled articles go live on their date automatically.
  - Optional: a daily Vercel Cron that calls a protected `/api/revalidate` route (`REVALIDATE_SECRET`) for a crisp cut-over at midnight PT.
- **Routing per glass:** `/blog/[slug]` for plain and `/faith/[slug]` for stained, read from `site.config.json`. The wrong glass at a path → 404 or redirect to the right one.
  - `/blog` has category filter chips, plus `/blog/category/[category-slug]` pages, live articles only.
  - Pull quotes render inside articles. Series articles link previous and next.
- **Not rendered:** `content/article-assets/<slug>.md` (194 files of social, newsletter and podcast-outline material per article; for bots and newsletters). Never route to it.
- **Launch starter set (16, published 2026-11-21, `featured: true`):**
  1. Acceptance Is Not Surrender (Emotional Resilience, Recovery, and Perspective)
  2. Control Is Often Fear in Disguise (Identity, Self-Awareness, and Inner Leadership)
  3. Culture Is What You Promote and Permit (Organizational Culture and Healthy Environments)
  4. Don’t Build Rockets with Car Engineers (Vision, Strategy, Change, and Innovation)
  5. Every Conflict Has Two Conversations (Conflict, Accountability, and Repair)
  6. Every Promotion Requires a Funeral (Purpose, Calling, Career, and Contribution)
  7. Every Relationship Has a Trust Account (Trust, Relationships, and Connection)
  8. If You Know Your Value, You Add Value (Identity, Self-Awareness, and Inner Leadership)
  9. Leadership Isn’t Communication. It’s Translation (Communication, Listening, and Understanding)
  10. Leadership Moves at the Speed of Trust (Trust, Relationships, and Connection)
  11. People Don’t Grow Where They Don’t Feel Safe (Organizational Culture and Healthy Environments)
  12. Systems Beat Willpower (Habits, Focus, Capacity, and Personal Effectiveness)
  13. The Leader Who Got You Here Won’t Get You There (Leadership Growth, Character, and Credibility)
  14. You Cannot Pour From an Empty Cup (Boundaries, Compassion, and Sustainable Service)
  15. Your Best People Leave Before They Resign (Delegation, Empowerment, and Team Development)
  16. Your Team Doesn’t Need Perfect Leaders. They Need Honest Ones (Leadership Growth, Character, and Credibility)
- **Drip schedule:** the other 178 plain articles are `status: scheduled`, **3 a week (Mon/Wed/Fri) from 2026-11-23 through 2028-01-10**, rotating categories round-robin, with the Culture Series in part order.
  - The 7 articles the source catalog flagged as faith-toned are the last 7 slots. Each carries a `glassNote` so Brett can retag it stained or reschedule it before its date.
  - The full table is in `content/data/ARTICLE-SCHEDULE.md` (and `article-schedule.json`). To change the cadence, edit `publishDate` values.
- **Faith feed:** all 13 stained articles are `published` with their original 2019/2023 dates.

## 6. Audiobook purchase (Spiritual Resources)
- *Free To Be Me: Unlocking All You Were Created To Be*, by Steve Chua and Barbara Chua, narrated by Steve, 8 hrs 29 mins. Audible ASIN B0HRCDTVPS; Audible lists the release date as 2026-11-29. Book: Amazon ASIN B0C6P2S84Y (pub. 2023-05-31); ebook also on Lulu.
- **Buy button:** reads `process.env.NEXT_PUBLIC_STRIPE_AUDIOBOOK_LINK` through one config module (`lib/commerce.ts`). If it is empty, hide the direct-buy button and show **Listen on Audible** + **Buy the book on Amazon**. Never render a dead or fake button. Do the same for the course, DVD, workbook and donation links (`NEXT_PUBLIC_STRIPE_COURSE_LINK`, `..._DVD_LINK`, `..._WORKBOOK_LINK`, `..._DONATION_LINK`).
- **Price:** shown from `products.json`, currently `null`. Show no price until it is set.
- **Delivery:** to be decided. The page links out to Stripe; post-purchase delivery is out of scope for this build. Put a short `app/thank-you/page.tsx` in place as the Payment Link success URL.
- **Before going live, Brett must:** confirm which Stripe account to use, and confirm the ACX deal is **non-exclusive**. ACX Exclusive distribution does not allow selling the audiobook on your own site.

## 7. SEO and schema
- **One Person entity:** JSON-LD from `content/data/person.schema.json` on every page, `@id` `https://www.stevechua.net/#person`, with `sameAs` covering both old domains, his socials, InsightOut, the podcast and Amazon.
- `/resources/spiritual/free-to-be-me`: a `Book` with `workExample` entries `Audiobook` (readBy Steve Chua, duration PT8H29M, ASIN B0HRCDTVPS) and `Book` (ASIN B0C6P2S84Y). Authors are the Person @id plus Barbara Chua.
- Articles: `BlogPosting` (author = Person @id). Podcast: `PodcastSeries`. Plus `BreadcrumbList` and `WebSite`.
- Per-page titles and meta descriptions: write fresh ones. The legacy pages had none (`legacyDescription` is empty in the page files), so use the article excerpts for articles.
- OG images per page, with a default OG from the primary portrait. Canonicals are on `https://www.stevechua.net`.

## 8. Redirects
Load them from `content/data/redirects.json` in `next.config` `redirects()`:
- **Same-domain legacy paths:** old `/blog/<slug>` goes to `/faith/<slug>`, `/free-to-be-me` to `/resources/spiritual/free-to-be-me`, the product pages map to their resource pages, and the Squarespace template leftovers (`/blog-1/*`, `/meal-plans/*`, `/services`, `/cart`) go to sensible pages. `/blog` keeps its path, but it now shows plain articles.
- **stevechuaintl.com → stevechua.net:** host-matched rules (`has: [{type:'host', value:'(www\\.)?stevechuaintl\\.com'}]`). The catch-all goes last. They are inert until that domain is attached in Vercel, which needs Brett's OK. No DNS changes.

## 9. Forms
- **Contact:** a route handler `app/api/contact/route.ts` with a honeypot field and basic rate limiting. It sends through Resend when `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set. Without them it returns a friendly error asking the visitor to use LinkedIn. Do not hard-code Steve's personal email.
- **Newsletter:** the same handler with `type=newsletter`. The legacy Squarespace newsletter blocks were never connected ("needs a storage option"), so nothing is lost. An ESP comes later.

## 10. Design direction
- **Modernize faithfully** with a calm, premium executive look.
- **Brand colors** (from stevechua.net): gold `#FBC75A` (accent), olive `#556B47` (dark accent), taupe `#B19D80` (light accent), plus warm off-white and near-black.
  - Plain-glass pages lean olive, near-black and white, with gold accents.
  - /faith can be warmer, with more taupe and gold and the nature imagery.
- **Legacy fonts** are Ivy Mode (headings) and Athelas (body), both Adobe Fonts. Use the closest free fonts through `next/font`, for example Cormorant Garamond or Bodoni Moda for headings and Source Serif 4 or Crimson Pro for body, with a clean sans (Inter) for UI. Keep the fonts as design tokens.
- **Logo:** the Steve Chua International tree logo (`/images/net/SteveChuaInternational.png`). Use a text wordmark "Steve Chua" in the header if the PNG doesn't hold up. The Seek First International logo is legacy, so leave it out of the header.
- **Photos:**
  - Primary: `/images/net/_G0A5537.jpeg`. Cutout: `/images/net/DAD4.png`.
  - Coaching: `/images/net/IMG_2692.jpeg`. Office: `/images/intl/Screen-Shot-2023-08-28-at-8.26.44-PM.png`.
  - The full inventory with roles is in `content/data/images.json`.
- Stock backgrounds are optional; prefer real photos of Steve. Ignore any `squarespace-cdn.com` image URLs left in `content/pages/*` (template stock from other sites).

## 11. Content files
- `content/pages/net-*.md` and `content/pages/intl-*.md`: cleaned copy per legacy page, with front matter holding the legacy URL and title.
- `content/articles/*.mdx`: 194 plain leadership articles + 13 stained legacy articles (see §5).
- `content/article-assets/`: per-article promo and podcast material (not rendered).
- `content/data/ARTICLE-SCHEDULE.md`, `article-schedule.json`: starter set and drip schedule.
- `content/data/`: `site.config.json`, `products.json`, `testimonials.json` (6 book endorsements, 3 coaching testimonials), `person.schema.json`, `redirects.json`, `images.json`.
- `content/_source/<domain>/`: raw crawl markdown of every legacy URL, including template leftovers, for reference. Do not render it.
- `content/_source/podcast-outlines/`: Steve's podcast outline docs (reference only).
- `public/images/{net,intl,book}`: 66 images at the largest available size.

## 12. Open items (notes, not blockers)
1. **Stripe account** for live payments (Brett). Set the audiobook price.
2. **ACX** exclusivity. Audiobook delivery method (download link or emailed file).
3. **Legacy coaching packages** ($69.95/mo ×2, $129.95/mo). The descriptions on stevechuaintl.com were lorem ipsum. Confirm with Steve whether they are real; meanwhile show "Book a free 30-min chat" as the primary CTA.
4. **Identity Encounter course.** Where the videos live and how access works. Also whether the DVD and workbook are still sold, and who ships them.
5. **Bio wording.** Brett used "former senior pastor"; public sources say *founding pastor* of Life as One Church (current senior pastors are JP & Ellen Park). Confirm with Steve.
6. A hi-res audiobook cover (2400px ACX master in Drive) to replace the 500px Audible image.
7. Contact destination email, and an ESP for the newsletter.
8. **Article review:** 7 drip articles carry a `glassNote` (faith-toned per the source catalog) and are scheduled last (Dec 2027-Jan 2028). The source docs' `wordCreated` dates (2013) are template metadata, not real publish dates.
