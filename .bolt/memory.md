# Project memory

## Product intent & audience

- **OZECU**: Bursa-based automotive ECU software & chip tuning service business.
- Target audience: vehicle owners in Bursa/Turkey seeking ECU programming, performance tuning, and related diagnostics.
- Single-page marketing site (SPA); navigation works via in-page scroll links, no separate routes.
- Recent addition: a portfolio/showcase gallery of completed jobs (user-provided portrait photos of real vehicles).

## Brand personality & voice

- Turkish-language content (tr_TR locale).
- Professional, technical, service-oriented tone.
- Business name: **OZECU**; dark theme with brand red as accent color.

## Visual design & UX direction

- Existing design, colors, animations, components, and working functions are considered finalized — must not be altered unless explicitly requested.
- Avoid touching unnecessary files when making targeted changes.
- **Gallery pattern established** ("OZECU Tarafından İşlem Yapılan Araçlar", below "Araç Tipleri"): portrait-oriented (3:4) cards in a uniform grid (2 cols mobile, 5 cols desktop), lazy-loaded images with defined dimensions, hover = subtle zoom + brand-red border, gradient overlay bottom bar with vehicle name and service label (service in red), single WhatsApp CTA button ("Aracınız İçin Yazın").
- Image alt texts include local SEO keywords ("Bursa", "chip tuning", "ECU yazılımı"); section carries a "Referans Araçlar" eyebrow label.
- Portrait (vertical) photos are the user's typical upload format — prefer 3:4 crops for galleries.

## Decisions, constraints & rationale

- **Preferred canonical domain**: `https://ozecu.com/` (non-www). All SEO URLs (robots.txt, sitemap, canonical, OG) consistent with this.
- **robots.txt**: `public/robots.txt` — allows all crawlers, points to sitemap.
- **sitemap.xml**: `public/sitemap.xml` — only includes real indexable URL (`/`); no fabricated service pages.
- **index.html SEO tags**: title `Bursa ECU Yazılım ve Chip Tuning | OZECU`; meta description, canonical, Open Graph (og:type=website, og:locale=tr_TR), Twitter Card set; OG image `https://ozecu.com/images/logo61.jpeg`.
- **Schema.org JSON-LD**: `LocalBusiness`; name OZECU; verified contacts: phone +90 531 947 74 16, email info@ozecu.com, Instagram @oz.ecu; service area Bursa; 8 services in `OfferCatalog` (Stage 1, ECU Programlama, Bench İşlemleri, Şanzıman Yazılımı, AdBlue, DPF, EGR, Arıza Teşhisi).
- Intentionally excluded unverified data: physical address, working hours, aggregateRating, customer ratings.
- www/non-www 301 redirect cannot be handled inside Bolt static hosting — must be configured at DNS/domain provider level.
- Gallery content (5 vehicles) labeled with **assumed Stage 1** service tags; user was offered per-vehicle correction:
  - BMW 520i F10, BMW 316i F30, Renault Megane 3 Coupe 1.5 dCi, Fiat Albea 1.3 Multijet, Fiat Fiorino 1.3 Multijet.

## Open questions & assumptions

- Per-vehicle service labels in the gallery are assumptions (all "Stage 1"); user may correct (e.g., DPF solutions).
- www → non-www 301 redirect still pending at DNS/provider level; canonical tag mitigates but does not replace it.
- OG image URL assumed valid on the live domain; not independently verified.
- If additional real pages/routes are added later, sitemap.xml and internal linking should be updated.
- New gallery images: assumed hosted locally; file paths/optimization not verified beyond build success.