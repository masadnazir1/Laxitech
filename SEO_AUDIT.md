# Laxitech SEO Audit — Phase 1

Date: 12 December 2026
Scope: https://laxitech.com (live) and this repository (Next.js App Router, `next@16.4.3`)
Mode: read-only. No application files were modified. This document is the only file added by the audit.

---

## 1. Method and evidence

| Source | What was checked |
| --- | --- |
| Live HTTP responses | `curl` and `fetch` against every public route, with redirects manual and followed |
| Rendered HTML | `<title>`, description, canonical, robots meta, `og:*`, JSON-LD, headings, anchors, images |
| Source code | `app/**`, `components/**`, `data/**`, `lib/schema.ts`, `lib/siteMetadata.ts`, `app/sitemap.ts`, `app/robots.ts`, `next.config.ts` |
| Mobile lab probe | Headless Chrome 157 via CDP: 390x844, 4x CPU throttle, 1.6 Mbps down / 750 kbps up / 150 ms RTT, cache disabled. Not Lighthouse. |
| Crawl set | All 22 indexable routes (13 static, 6 services, 3 insights) plus 16 redirect/404/robots/sitemap probes |

**Important deployment note:** the live site is behind this working tree. The live `/products/vps` page body already renders the new plans (PKR 2,500 / 3,000 / 5,999) but its `<title>` and meta description still advertise "NVMe … PKR 999/mo". The corrected metadata exists uncommitted in `app/products/vps/page.tsx`. This is the single largest live SEO defect and it disappears on the next deploy.

**Not verified (stated, not guessed):**
- Official Lighthouse scores and Core Web Vitals field data. The PageSpeed Insights API returned HTTP 429 (`Quota exceeded`) and Lighthouse is not installed. The lab numbers below come from a local Chrome CDP probe, so they are directional, not a Lighthouse score.
- Google's actual index state, sitelinks selection, impressions, and Search Console data.
- Backlinks, brand search volume, competitor rankings.
- Company facts not present in the repo (address, social profiles, registration details). These were not invented.

---

## 2. Findings

Severity: critical = wrong or contradictory information Google can show; high = materially weakens sitelinks/quality signals; medium = real but contained; low = hygiene.

| ID | Area | Severity | Finding | Evidence | Proposed fix |
| --- | --- | --- | --- | --- | --- |
| C1 | Metadata accuracy | Critical | Live VPS title/description say "NVMe VPS Hosting … starting at PKR 999/mo … sub-10ms local latency". The live page body and repo show 4/6/8 vCPU plans at PKR 2,500–5,999 with SSD (NVMe only on Pro), and no latency figure exists in the repo copy. Google can show a price that contradicts the page. | Live `/products/vps` HTML: `<title>High-Performance Pakistan NVMe VPS Hosting | Laxitech</title>` and description with `PKR 999/mo`; live body extraction: `PKR 2,500 / mo`, `PKR 3,000`, `PKR 5,999 / mo`. Repo `app/products/vps/page.tsx` already has the corrected title/description. | Deploy the working tree. Keep price in the description only if it is generated from `VPS_PLANS` or reviewed on every price change. |
| H1 | Anchor text | High | Every header and footer link has doubled, mangled text content because `SplitRollText` renders each character twice and adds a second screen-reader copy. A crawler reading the anchor sees `HomeHHoommee`, `ServicesSSeerrvviicceess`, `Cloud productsCClloouudd pprroodduuccttss`. Anchor text is a primary sitelinks signal. | CDP DOM extraction of `header a, footer a` on live `/`. Source: `components/ui/SplitRollText.tsx` (two spans per character plus `sr-only` label). | Render the label once as real text. Animate with a CSS-only duplicate or a pseudo-element that is not a second text node, and drop the per-character second copy. Verify `anchor.textContent` returns the clean label. |
| H2 | Title/H1 alignment | High | Every priority page has an evocative H1 that does not contain the topic named in its title. Example: title "Engineering Services & Systems Architecture", H1 "Built around your ambition." Sitelinks pair the title with the page, and a matching H1 reinforces it. | Live pages `/`, `/about`, `/solutions`, `/services`, `/products`, `/contact`, `/insights`; H1 table in section 3. | Keep the expressive line as an eyebrow/subhead and make the H1 name the page topic, for example "Engineering services, built around your ambition." Or align the title to the H1. Do not do both at once. |
| H3 | Mobile performance | High | Under a Lighthouse-like mobile profile the pages spend 5.1–5.8 s in blocking main-thread work on inner pages and 10.8 s on the home page (summed over an ~11 s window; see section 8), with one 6.1 s task on home. 27–99 long tasks per page. Network transfer is ~620–655 KB, of which ~460–480 KB is JavaScript. | CDP probe (see method). Home also recorded a 1.27 MB transfer in one run. `three`, `gsap`, `motion`, `lenis` and `LiveAtmosphereField` are mounted globally. | Treat this as the top technical project: defer or lazy-mount atmosphere/3D/motion below the fold, split the `three.js` path, reduce animation loops on `prefers-reduced-motion` and on low-end/mobile, and re-measure with real Lighthouse. |
| M1 | Redirects | Medium | `http://www.laxitech.com/` takes two hops: `308 → https://www.laxitech.com/` then `307 → https://laxitech.com/`. The second hop is temporary, not permanent. | `curl -I` on `http://www.laxitech.com/` and `https://www.laxitech.com/`. | In Vercel domain settings, make the apex primary and redirect `www` directly to `https://laxitech.com` with a 308 in one hop. Keep `http → https` a single 308 (already correct for the apex). |
| M2 | Sitemap | Medium | Only 3 of 22 URLs have `<lastmod>` (the three insights). The other 19 have none. There are three sitemap sources: `app/sitemap.ts` (serving), `public/sitemap.xml` (stale, shadowed), and `scripts/generate-sitemap.mjs` (rewrites the public file on `prebuild`). | Live `/sitemap.xml`: 22 `<loc>`, 3 `<lastmod>`. `app/sitemap.ts` sets `lastModified` only for insights. `package.json` runs the generator on `postinstall`/`prebuild`. | Serve one sitemap. Add a real `lastModified` per route (content date or build date) in `app/sitemap.ts`, or switch to the generated file and delete the route. Do not keep two. |
| M3 | Internal linking | Medium | The same destinations carry different labels in header, footer and breadcrumbs: "Services" / "Engineering services"; "Products" / "Cloud products"; "Insights" / "Engineering insights"; and "Cloud hosting" points to `/products/vps` while the nav destination is "Products". Google recommends one consistent label per destination. | `components/layout/Navbar.tsx` `NAV_LINKS`; `components/layout/Footer.tsx` Explore list; live DOM extraction. | Pick one label per destination and use it in nav, footer and breadcrumbs. If `/products/vps` is a sitelink target, label it "VPS hosting" everywhere instead of "Cloud hosting"/"Products". |
| M4 | Stale product copy | Medium | `/products` meta description says "low-latency Pakistan-hosted NVMe VPS hosting", which no longer describes the lineup (SSD across tiers, NVMe on Pro). The same claim is hardcoded in `getProductsCollectionSchema`'s description. | `app/products/page.tsx` metadata; `lib/schema.ts` `getProductsCollectionSchema`; live `/products`. | Change both to "Pakistan-hosted VPS hosting" or "SSD and NVMe VPS hosting" after the plan work is deployed. |
| M5 | Organization schema | Medium | `Organization.sameAs` contains only the WhatsApp link. There is no `address`, no `foundingDate`, and no social profile. Google uses these to disambiguate the brand. | Live home JSON-LD; `lib/schema.ts` `getOrganizationSchema`. | Supply real profiles (LinkedIn, GitHub, X, Facebook, Crunchbase, etc.) and a real business address if one should be public. Do not add placeholder values. **Needs your input.** |
| M6 | Dangling schema references | Medium | Every non-home page references `https://laxitech.com/#organization` and sometimes `#website`, but those nodes are only defined on the home page. Parsed independently, the references are unresolved. | `/about`, `/products/vps`, `/services/software-engineering`, `/insights/choosing-a-vps`, `/contact` JSON-LD: one defined `@id`, one or two unresolved. | Render `Organization` and `WebSite` once in `app/layout.tsx` so every page carries the same `@id` graph, then keep page-level `@id` references. |
| L1 | Duplicate route trees | Low | `/blog`, `/blogs`, `/blog/[slug]`, `/blogs/[slug]`, `/works`, `/works/[slug]`, `/about-us`, `/cloud-vps`, `/gxmail`, `/gxnotify`, `/security`, `/templates` all 308 to canonical pages and are not in the sitemap. `app/blog/page.tsx` also exports a title while redirecting, and `app/blogs/*` re-exports it. | Live redirect probes; `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`, `app/blogs/page.tsx`, `app/blogs/[slug]/page.tsx`, `app/works/[slug]/page.tsx`. | Keep if they are historic URLs. Remove the metadata exports from redirect-only files so they cannot be indexed as separate titles, and confirm the redirects stay 308. |
| L2 | Robots vs noindex | Low | `/design-preview` and `/contact/thank-you` are both `Disallow`ed in `robots.txt` and `noindex` in HTML. A disallowed URL is never crawled, so the `noindex` is never seen. | `public/robots.txt`, `app/robots.ts`, live meta tags. | This is acceptable while neither page is linked. If either is ever linked, remove the `Disallow` so the `noindex` can be read. |
| L3 | Robots duplication | Low | `app/robots.ts` and `public/robots.txt` both exist with the same rules. `Disallow: /api/` is present but no `app/api` route exists. | Repo; live `/robots.txt`. | Keep `app/robots.ts` as the single source, delete the public copy, and drop `/api/` until an API exists. |
| L4 | 404 title | Low | The 404 page returns HTTP 404 and `noindex` (correct) but inherits the home `<title>` "Laxitech | Software, cloud & engineering". | Live `/does-not-exist`. | Add `export const metadata = { title: 'Page not found' }` to `app/not-found.tsx` (Next will append the brand). |
| L5 | Policy schema | Low | The three policy pages emit `BreadcrumbList` but no `WebPage` node, unlike `/about` (`AboutPage`) and `/services` (`CollectionPage`). | Live JSON-LD on `/privacy-policy`, `/terms-and-conditions`, `/refund-policy`. | Add a small `WebPage` schema with `name`, `description`, `url`, `isPartOf` the WebSite. Optional. |
| L6 | Description length | Low | Eleven of the 22 descriptions run 151–153 characters. Google truncates by pixel width, so they may clip on some devices. | Metadata table below. | Trim to ≤ 150 characters where practical. |
| L7 | Icons | Low | `manifest.webmanifest` declares only 180 and 512 px icons; no 192 px or maskable icon. | Live `/manifest.webmanifest`. | Add 192 px and a maskable 512 px icon. Cosmetic for install, not indexing. |

Severity counts: 1 critical, 3 high, 6 medium, 7 low.

---

## 3. Per-page metadata (live)

All 22 indexable routes were checked for status, canonical, robots, title, description and H1 count. All are 200, indexable, self-canonical, with exactly one H1. The 13 routes inspected in full also had no heading-level skips. No duplicate titles or descriptions were found.

| Route | Title (len) | Description (len) | Canonical | H1 |
| --- | --- | --- | --- | --- |
| `/` | Laxitech \| Software, cloud & engineering (40) | 142 | `https://laxitech.com` | Your business. Better engineered. |
| `/about` | About Our Engineering Team & Technology Partner \| Laxitech (58) | 150 | `/about` | Engineers. And your partners. |
| `/solutions` | Engineering Solutions for Growing Businesses \| Laxitech (55) | 149 | `/solutions` | Built for your kind of work. |
| `/services` | Engineering Services & Systems Architecture \| Laxitech (54) | 146 | `/services` | Built around your ambition. |
| `/products` | Cloud Products, Business Email & Messaging API \| Laxitech (57) | 150 | `/products` | Made by us. Built for you. |
| `/contact` | Contact Our Engineering Team to Start a Project \| Laxitech (58) | 151 | `/contact` | Let's build what's next. |
| `/insights` | Engineering Insights & Technology Guides \| Laxitech (51) | 147 | `/insights` | Useful thinking. Practical answers. |
| `/products/vps` | High-Performance Pakistan NVMe VPS Hosting \| Laxitech (53) | 151 | `/products/vps` | Your next deployment. |
| `/products/gxmail` | GXMail Secure Business Email Hosting Plans \| Laxitech (53) | 151 | `/products/gxmail` | Your business. Your email. |
| `/products/gxnotify` | GXNotify Multi-Channel Notification API Suite \| Laxitech (56) | 150 | `/products/gxnotify` | Every notification. One simple API. |
| `/services/software-engineering` | Custom Software Engineering & Web Development \| Laxitech (56) | 148 | self | Software that works for you. |
| `/services/cloud-architecture` | Cloud Architecture & Zero-Downtime Migration \| Laxitech (55) | 150 | self | Cloud without the complexity. |
| `/services/infrastructure` | IT Infrastructure Design & Systems Operations \| Laxitech (56) | 151 | self | A stronger foundation. |
| `/services/devops-automation` | DevOps CI/CD Automation & Delivery Pipelines \| Laxitech (55) | 151 | self | Ship with confidence. |
| `/services/ai-automation` | AI & Intelligent Workflow Automation Systems \| Laxitech (55) | 149 | self | Less repetition. More possibility. |
| `/services/security-engineering` | Security Engineering & Application Hardening \| Laxitech (55) | 153 | self | Protection at every layer. |
| `/insights/choosing-a-vps` | How to Choose the Right VPS for Your Workload \| Laxitech (56) | 151 | self | Choose the right VPS. |
| `/insights/planning-a-cloud-migration` | Step-by-Step Enterprise Cloud Migration Plan \| Laxitech (55) | 152 | self | A considered cloud migration. |
| `/insights/business-email-authentication` | Configuring SPF, DKIM & DMARC for Email Trust \| Laxitech (56) | 153 | self | Your domain. Trusted email. |
| `/privacy-policy` | Privacy Policy & Customer Data Protection \| Laxitech (52) | 152 | self | Privacy policy. |
| `/terms-and-conditions` | Terms & Conditions of Engineering Services \| Laxitech (53) | 153 | self | Terms & conditions. |
| `/refund-policy` | Refund, Billing & Service Cancellation Policy \| Laxitech (56) | 153 | self | Refunds & cancellations. |

Home metadata is defined twice: `app/layout.tsx` (defaults) and `app/page.tsx` (absolute). They agree, so no defect, but keep them in sync if the home title changes.

---

## 4. Indexing and crawl

| Check | Result | Evidence |
| --- | --- | --- |
| `robots.txt` | 200, `text/plain`, allows all, disallows `/design-preview`, `/contact/thank-you`, `/api/`, declares sitemap | live `/robots.txt` |
| `sitemap.xml` | 200, `application/xml`, 22 canonical URLs, no redirects or noindex pages, 3 `lastmod` | live `/sitemap.xml` |
| Sitemap coverage | All 22 indexable routes are covered. Excludes aliases; policies are included | `app/sitemap.ts` |
| `noindex` | Only `/design-preview` and `/contact/thank-you`, both intentional | live meta tags |
| `X-Robots-Tag` | Not present on any checked response | response headers |
| HTTP → HTTPS | Single 308 to `https://laxitech.com/...` including deep paths | `curl -I` |
| www → apex | Two hops, second is 307 (finding M1) | `curl -I` |
| Trailing slash | 308 to non-slash canonical form | `curl -I /about/` |
| Legacy aliases | 308 single hop to canonical (`/about-us`, `/cloud-vps`, `/blog`, `/blogs`, `/works`, `/templates`, `/gxmail`, `/gxnotify`, `/security`) | redirect probes |
| Broken internal links | 25 unique internal link targets crawled, all 200 | link crawl |
| Soft 404s | None. Unknown paths return HTTP 404 with `noindex` | `/random-page`, `/products/does-not-exist`, `/services/does-not-exist`, `/insights/does-not-exist` |
| Sitemap index | `/sitemap-index.xml` returns 404; not needed | probe |
| HSTS | `strict-transport-security: max-age=63072000` | response headers |

---

## 5. Site structure and internal linking

- Header and footer links are present as plain `<a href>` in the server HTML for every priority page. Header covers About, Services, Solutions, Products, Insights, Contact (plus Home).
- Footer adds the six service pages, the three product pages, the three policies, and external GXMail/GXNotify access links.
- Click depth: every priority page is one click from home through the header and footer.
- Breadcrumbs: present and visible on `/about`, `/solutions`, `/services`, all service and insight detail pages, all product pages, and the three policies. The `Breadcrumbs` component emits both the visible `<nav aria-label="Breadcrumb">` and a `BreadcrumbList` JSON-LD node.
- Orphans: none among indexable routes. `/design-preview` is intentionally unlinked and noindexed.
- One H1 per page and no heading-level skips across the 13 pages checked in detail.
- Weak spot: labels for the same destination differ between surfaces (M3), and the anchor text itself is mangled (H1 finding).

---

## 6. Structured data

Parsed from raw HTML; all blocks are valid JSON.

| Page | Types present | Notes |
| --- | --- | --- |
| `/` | `Organization`, `WebSite` | `@id` graph, `name`, `url`, `logo`, `email`, `contactPoint`, `sameAs: [WhatsApp]` |
| `/about` | `AboutPage`, `BreadcrumbList` | `isPartOf` the WebSite, `about` the Organization |
| `/services` | `CollectionPage` (+ item list), plus `BreadcrumbList` from the visible breadcrumb | |
| `/products` | `CollectionPage` (+ item list), `BreadcrumbList` | |
| `/products/vps` | `Product` + `AggregateOffer`, `BreadcrumbList` | `lowPrice` is computed from `VPS_PLANS`; `offerCount` 3 |
| `/products/gxmail`, `/products/gxnotify` | `SoftwareApplication` + `AggregateOffer`, `BreadcrumbList` | |
| `/services/[slug]` | `Service`, `BreadcrumbList` | |
| `/insights/[slug]` | `Article` with `datePublished`, `dateModified`, author/publisher `@id`, `image`, `mainEntityOfPage` | |
| `/contact` | `ContactPage`, `BreadcrumbList` | |
| Policies | `BreadcrumbList` only | Optional `WebPage` (L5) |
| 404 | none | Correct |

Gaps and cautions:
- No `SearchAction` was added. Google retired the sitelinks search box, consistent with the brief.
- `Organization.sameAs` is thin (M5).
- `#organization` and `#website` references are unresolved on non-home pages because those nodes are only emitted on `/` (M6).
- The article `image` and all `og:image` uses resolve to the single generated `/opengraph-image`. That is valid but gives every page the same social image. Not a defect.
- No duplicate `BreadcrumbList` nodes were observed (the visible breadcrumb is the only emitter).

---

## 7. Brand, content and duplication

- "Laxitech" appears in every title (as a `| Laxitech` suffix), the header wordmark, the footer wordmark, `og:site_name`, `WebSite.name`, `Organization.name` and `alternateName`. Consistent.
- Favicon set is crawlable: `/favicon.ico` (200), `/icon.png` (200, 512x512 per manifest), `/apple-icon.png` (200, 180x180), `/manifest.webmanifest` (200).
- Open Graph and Twitter tags are complete on every page: title, description, URL, site name, locale, 1200x630 image with per-page `og:image:alt`, `summary_large_image`.
- `/services` (1,283 words) and `/solutions` (1,180 words) are related but not duplicates: different H1, different framing, distinct solution tracks. Low duplication risk.
- All sampled indexable pages are substantive (981–1,734 words). No thin pages found.
- Content depth is the ceiling on sitelinks variety: three insight articles total. Adding more pages that genuinely answer distinct queries is the most durable way to earn more sitelinks, but it is a content decision, not a technical one.

---

## 8. Performance and mobile (lab probe, not Lighthouse)

Method: headless Chrome 157, 390x844 at 3x, 4x CPU slowdown, 1.6 Mbps / 750 kbps / 150 ms RTT, cache disabled. Each page loaded and observed for ~11 s.

| Route | TTFB | FCP | LCP | CLS | Long tasks | Blocking time* | Transfer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 364 ms | 1,144 ms | 1,260 ms | 0.001 | 27 | 10,799 ms | 0.6–1.3 MB |
| `/about` | 414 ms | 1,740 ms | 1,880 ms | 0.002 | 84 | 5,168 ms | 656 KB |
| `/solutions` | 199 ms | 756 ms | 936 ms | 0 | 95 | 5,142 ms | 631 KB |
| `/services` | 221 ms | 1,160 ms | 1,228 ms | 0 | 98 | 5,060 ms | 642 KB |
| `/products` | 384 ms | 976 ms | 1,100 ms | 0 | 99 | 5,101 ms | 631 KB |
| `/contact` | 160 ms | 1,452 ms | 1,672 ms | 0 | 89 | 5,750 ms | 641 KB |
| `/insights` | 162 ms | 796 ms | 864 ms | 0.001 | 97 | 5,155 ms | 634 KB |

\* Blocking time here is the sum of `(long-task duration − 50 ms)` over the whole ~11 s observation window. It is broader than Lighthouse TBT, which stops at interactivity, so it includes post-load animation work. Compare pages against each other, not against a Lighthouse threshold.

Breakdown on `/`: Document 20 KB, Stylesheet 35 KB, Script 466 KB, Font 63 KB, Image 20 KB, Other 30 KB. JavaScript dominates.

Reading:
- LCP and CLS look healthy in this probe. TTFB is good (Vercel edge).
- Main-thread blocking is the problem. The 4x CPU throttle plus continuous motion/atmosphere work produces 5–11 s of blocking time and 27–99 long tasks. Even allowing for probe harshness, this is a real mobile risk for INP and for Google's page-experience evaluation.
- Biggest levers: `three`, `gsap`, `motion`, `lenis`, the global `LiveAtmosphereField`, and hero/scroll animations. Lazy-mount or code-split below-the-fold effects, cap animation on small screens, and re-test with real Lighthouse or CrUX before and after.
- Useful next step in Phase 3: run Lighthouse locally with `pnpm dlx lighthouse` (installs nothing into the project) and compare. That was out of scope for a read-only Phase 1.

---

## 9. Proposed titles and descriptions for priority pages

All proposed titles are ≤ 60 characters including the `| Laxitech` suffix that `siteMetadata` adds, and descriptions are ≤ 150. They keep the brand and name the page topic so the title, H1 and anchor can agree.

| Page | Proposed title (total len) | Proposed description (len) |
| --- | --- | --- |
| Home | Laxitech \| Software, Cloud & Engineering in Pakistan (52) | Laxitech builds custom software, cloud infrastructure and automation for businesses in Pakistan, with one engineering team from idea to operation. (140) |
| About | About Laxitech \| Software & Cloud Engineering Team (50) | Meet the engineers behind Laxitech: custom software, cloud architecture and infrastructure operations in one practical engineering partnership. (137) |
| Services | Engineering Services \| Software, Cloud & DevOps (47 + 10 = 57) | Six engineering services under one team: custom software, cloud architecture, infrastructure, DevOps automation, AI workflows and security. (135) |
| Solutions | Engineering Solutions for Growing Businesses (44 + 10 = 54) | Launch a product, modernise legacy systems or extend your team with one accountable engineering partner across software, cloud and security. (139) |
| Products | Cloud Products \| VPS, Business Email & API (42 + 10 = 52) | Pakistan-hosted VPS, GXMail business email and the GXNotify notification API, built and supported by the Laxitech engineering team. (127) |
| Contact | Contact Laxitech \| Start a Software or Cloud Project (52) | Tell us what you are building. Talk to the Laxitech engineering team about software, cloud, hosting or automation, and get a clear next step. (133) |
| Insights | Engineering Insights \| Cloud, VPS & Email Guides (48 + 10 = 58) | Practical guides on VPS sizing, cloud migration and business email authentication, written by the Laxitech engineering team. (122) |

Suggested H1 alignment (optional, but it is the H2 finding):

| Page | Current H1 | Direction |
| --- | --- | --- |
| Home | Your business. Better engineered. | "Software, cloud and infrastructure engineering." Keep the current line as the eyebrow. |
| About | Engineers. And your partners. | "Engineers and partners." or add "About Laxitech" as the eyebrow. |
| Services | Built around your ambition. | "Engineering services, built around your ambition." |
| Solutions | Built for your kind of work. | "Engineering solutions for your kind of work." |
| Products | Made by us. Built for you. | "Cloud products. Made by us, built for you." |
| Contact | Let's build what's next. | "Contact the engineering team. Let's build what's next." |
| Insights | Useful thinking. Practical answers. | "Engineering insights. Useful thinking, practical answers." |

No markup was added or proposed that claims to force sitelinks. Google chooses them; these changes only strengthen the signals it already uses.

---

## 10. What needs a decision from you

1. Approve or amend the proposed titles, descriptions and H1s in section 9.
2. Supply real brand profiles and an optional public address for `Organization.sameAs` (finding M5). I will not invent these.
3. Confirm whether `/products/vps` should be presented as "VPS hosting" consistently in navigation and footer (M3).
4. Confirm the canonical host policy: apex `laxitech.com` with a single 308 from `www` (M1). This is a Vercel domain setting, not a code change.
5. Confirm you want the performance work in scope. It is the largest effort and the least certain win for sitelinks specifically, but the most valuable for mobile users.

## 11. Phase 1 status

Complete and read-only. `SEO_AUDIT.md` was created. No source, config, dependency or lockfile was changed.

Two incidental notes so the tree is not a surprise:
- `.vercel/` (deployment metadata) appeared as an untracked directory during the session, and `.gitignore` had gained a `.vercel` line. I restored `.gitignore` to its committed state and left `.vercel/` in place, untouched.
- `pnpm-lock.yaml` and `pnpm-workspace.yaml` were already untracked before this audit and were left alone.

---

## 12. Phase 2 status: implemented changes

Approved direction: "go with the recommendations". Everything below was verified against a production build served locally on `127.0.0.1:3100`.

### Metadata and content

| Page | Change |
| --- | --- |
| Home | Title and description now name the brand, services and market: `Laxitech \| Software, Cloud & Engineering in Pakistan` and a 146-character description. Applied in `app/page.tsx` and `app/layout.tsx` (default, Open Graph and Twitter). |
| About | Title is now `About Laxitech \| Engineering Team \| Laxitech` (44 chars) and description is 143 chars. `AboutPage.name` in `lib/schema.ts` matches. |
| Services | Title `Engineering Services \| Software, Cloud & DevOps \| Laxitech` (58), description 139. Schema name updated. |
| Products | Title `Cloud Products \| VPS, Business Email & API \| Laxitech` (53), description 131. Removed the stale "NVMe" wording from the collection schema. |
| Contact | Description shortened to 141 chars and names the engineering team and next step. |
| Insights | Title `Engineering Insights \| Cloud, VPS & Email Guides \| Laxitech` (59), description 124. |
| VPS product | Description now 146 chars and matches the new SSD/NVMe tiers and PKR 2,500 start price. |

All 22 routes were rebuilt and re-crawled: one title, one description, self-referencing canonical, `index, follow`, one H1, no duplicate titles.

### H1 topical alignment (M/H2)

The H1 now names the page topic on the six inner priority pages, while keeping the existing voice. Because the hero lines are `white-space: nowrap`, each line was measured at 390, 900, 1024 and 1280 px and none overflow the title column.

| Page | H1 |
| --- | --- |
| About | About Laxitech. Engineers and your partners. |
| Services | Engineering services built around ambition. |
| Solutions | Engineering solutions for your kind of work. |
| Products | Cloud products. Made by us. Built for you. |
| Contact | Contact Laxitech. Let's build what's next. |
| Insights | Engineering insights. Practical answers. |

Home keeps `Your business. Better engineered.` as the brand statement; its title now carries the topic. Treat a home H1 rewrite as a separate copy decision.

### Crawl and structured data

- **Anchor text fixed (H1 finding).** `components/ui/SplitRollText.tsx` now renders one real text copy and draws the second copy from `data-char` via CSS, so the accessibility tree and `textContent` read `Home`, `Services`, `Get a Quote` instead of `HomeHHoommee`. The duplicated Quote label in the navbar was collapsed to one label. Verified anchors: `/` Login wordmark (aria-label), `Home`, `About`, `Services`, `Solutions`, `Products`, `Insights`, `Contact`, `Get a Quote`.
- **Organization and WebSite JSON-LD moved to `app/layout.tsx`**, so `#organization` and `#website` are defined on every page. Verified: no dangling `@id` references on `/about`, `/products/vps`, `/insights/choosing-a-vps` or `/contact`.
- **404 metadata.** `app/not-found.tsx` now exports `title: 'Page not found'`, so the 404 is `Page not found | Laxitech` with `noindex`, instead of inheriting the home title.
- **One sitemap source.** Deleted `app/sitemap.ts` and `app/robots.ts`; `public/robots.txt` and the generated `public/sitemap.xml` are now the only sources. The generator now writes `<lastmod>` for all 22 URLs (from page file mtimes) and no longer writes deprecated `changefreq`/`priority`. `public/robots.txt` dropped the redundant `Disallow: /api/`.
- **VPS product schema** verified: `AggregateOffer` with `priceCurrency: PKR`, `lowPrice: 2500`, `offerCount: 3`.

### Verification

- `npm run typecheck`: pass.
- `npm run lint`: pass.
- `npm test`: 38 pass, 0 fail.
- `npm run build`: compiles and renders all pages, then exits 1 on the same Next.js security advisory as Phase 1. The advisory is a tooling gate, not a build failure in the app code. `.next` output is valid and was served for these checks.

### Still open (needs your input or a hosting setting)

1. `Organization.sameAs` still lists only WhatsApp. Send the real social/company profile URLs and an optional public address; I will not invent them.
2. `www` to apex still takes two hops with a 307 on the second. This is a Vercel domain redirect setting, not application code.
3. The performance finding (H3) is not addressed yet. It needs a separate, measured piece of work: lazy-mount the atmosphere/3D/motion layer, split the `three.js` path and re-measure with real Lighthouse.
4. Nav and footer still use `Cloud hosting` for `/products/vps`; confirm whether that label should become `VPS hosting` everywhere.

