# SEO + GEO plan (B2B) — status 2026-12-08

GEO = being quoted/cited by AI assistants (ChatGPT, Perplexity, Claude, Gemini, Google AI Overviews).

## A. Already in place (on the site)
- Real URLs per language (`/en/`, `/th/`), 112 pre-rendered pages, sitemap with hreflang + lastmod, canonical + x-default.
- JSON-LD: Organization (DBD id, address), ProfessionalService, Service, FAQPage (36), Article (60), BreadcrumbList, WebApplication (calculators), DefinedTermSet.
- `llms.txt` + `llms-full.txt`, robots.txt open to Google/Bing and the AI crawlers (list in `scripts/prerender.mjs`).
- IndexNow (`npm run indexnow`, run a few minutes after each deploy), GA4 with `generate_lead` event.
- Bilingual titles/descriptions, all unique, none too long; OG images on every page.

- Added 2026-12-16: team page with author profile and editorial standards (Person schema; article bylines link to it), company facts and media kit page, Cooling-as-a-Service contract checklist page, glossary terms linked inside every guide, Atom feeds (`/th/feed.xml`, `/en/feed.xml`), WebSite/AboutPage/ContactPage schema, Organization contact point and topics, real per-page sitemap `lastmod` (`scripts/lastmod-cache.json`; commit it after each deploy).

- Added 2026-12-16 (batch 2): three topic hub pages (Cooling-as-a-Service, chiller efficiency, Thai tariffs and energy law) with CollectionPage/ItemList schema, a guide on what a guaranteed 10% saving means, downloadable contract checklist PDFs (Thai/English), semantic `<main>` on every page.

## B. Owner actions (cannot be done from code) — highest value first
1. **Google Search Console**: add `infinitycoolmaster.com` as a Domain property (DNS TXT in Cloudflare), submit `/sitemap.xml`, then check Pages > Indexing weekly. Also confirm GA4 `generate_lead` is marked as a Key event.
2. **Bing Webmaster Tools**: import from Search Console; this also feeds ChatGPT/Copilot search.
3. **Google Business Profile** for the Ari office (service-area B2B listing, Thai + English, phone 082-096-6595, category "Energy efficiency company" / "Air conditioning contractor").
4. **LinkedIn company page + Facebook page**: the site's `sameAs` points to `linkedin.com/company/infinity-coolmaster` and `facebook.com/infinitycoolmaster` — confirm these exact URLs exist (or give the real ones).
5. **Proof content** (the single biggest trust + citation lever): after Platinum Pro Plastic (Rayong) finishes commissioning, publish a case study with measured kWh/RT, baseline, IPMVP result, photos, and a client quote (with permission).
6. **Named expert author** for articles (name, title, short bio, photo, LinkedIn) so Article schema can credit a Person instead of the company (E-E-A-T).
7. **Backlinks / citations (Thai B2B)**: DBD/BOI/TGO listings where applicable, industry associations (e.g. Thai hotels, factories, building-energy bodies), supplier/partner pages (chiller OEM, IPMVP/EVO), guest articles in Thai trade media, press release for the first CaaS project.
8. ~~Office coordinates + opening hours~~ done (MBK Tower pin, Mon–Fri 09:30–18:30). Add the author's photo (`AUTHOR.image` in `src/seo/organization.ts`).

## C. Ongoing (monthly)
- Publish 2 articles/month aimed at buyer questions (cost, contract, risk, measurement) in Thai first, then English; each with a FAQ block and one number-backed claim.
- Run `npm run build && npm run deploy`, wait ~5 min, then `npm run indexnow`.
- Test AI citations: ask ChatGPT/Perplexity/Gemini 10 fixed buyer questions ("chiller as a service Thailand", "บริการเช่าชิลเลอร์ ไม่ต้องลงทุน") and log whether Infinity CoolMaster is cited.
- Search Console: review queries with impressions but position > 10, and improve those pages.
