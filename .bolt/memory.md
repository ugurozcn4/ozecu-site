# Project memory

## Product intent & audience

- **OZECU**: Bursa-based automotive ECU software & chip tuning service business.
- Target audience: vehicle owners in Bursa/Turkey seeking ECU programming, performance tuning, and related diagnostics.
- Single-page marketing site (SPA); no separate service/route pages exist.

## Brand personality & voice

- Turkish-language content (tr_TR locale).
- Professional, technical, service-oriented tone.
- Business name: **OZECU**.

## Visual design & UX direction

- Existing design, colors, animations, components, and working functions are considered finalized — must not be altered unless explicitly requested.
- Avoid touching unnecessary files when making targeted changes.

## Decisions, constraints & rationale

- **Preferred canonical domain**: `https://ozecu.com/` (non-www). All SEO URLs (robots.txt, sitemap, canonical, OG) are consistent with this.
- **robots.txt**: `public/robots.txt` — allows all crawlers, points to sitemap.
- **sitemap.xml**: `public/sitemap.xml` — valid XML; only includes real indexable URL (`/`). No fabricated service pages.
- **index.html SEO tags**: title `Bursa ECU Yazılım ve Chip Tuning | OZECU`; meta description set; canonical, Open Graph (og:type=website, og:locale=tr_TR), Twitter Card tags added; Bolt default OG image replaced with `https://ozecu.com/images/logo61.jpeg`.
- **Schema.org JSON-LD**: `LocalBusiness` type; name OZECU; verified contact: phone +90 531 947 74 16, email info@ozecu.com, Instagram @oz.ecu; service area Bursa; 8 services in `OfferCatalog` (Stage 1, ECU Programlama, Bench İşlemleri, Şanzıman Yazılımı, AdBlue, DPF, EGR, Arıza Teşhisi).
- Intentionally excluded unverified data: physical address, working hours, aggregateRating, customer ratings.
- www/non-www 301 redirect cannot be handled inside Bolt static hosting — must be configured at DNS/domain provider level.

## Open questions & assumptions

- www → non-www 301 redirect still pending at DNS/provider level; canonical tag mitigates but does not replace it.
- OG image URL (`/images/logo61.jpeg`) assumed valid and hosted on the live domain; not independently verified beyond user's existing asset.
- If additional real pages/routes are added later, sitemap.xml and internal linking should be updated to include them.