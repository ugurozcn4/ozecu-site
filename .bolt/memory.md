# Project memory

## Product intent & audience

- **OZECU**: Bursa-based automotive ECU software & chip tuning service business.
- Target audience: vehicle owners in Bursa/Turkey seeking ECU programming, performance tuning, and diagnostics.
- Single-page marketing site (SPA); navigation via in-page scroll links, no separate routes.
- Portfolio/showcase of completed jobs (user-provided portrait photos of real vehicles).

## Brand personality & voice

- Turkish-language content (tr_TR locale).
- Professional, technical, service-oriented tone; user is sensitive to copy feeling "amateur" — prefers polished, corporate phrasing.
- Dark theme with brand red as accent color.

## Visual design & UX direction

- Existing design, colors, animations, components, and working functions are finalized — do not alter unless explicitly requested. Avoid touching unnecessary files on targeted changes.
- **Gallery pattern**: "OZECU Tarafından İşlem Yapılan Araçlar" is a single-card auto-rotating horizontal carousel; auto-advance plus prev/next arrows and dot indicators. Card overlays show vehicle name, service(s), technical results. "Referans Araçlar" eyebrow label retained.
- **Carousel images**: no photo-count indicator; contain-style sizing on black background preserving natural aspect ratio (user rejected distorted/cropped portrait photos). Both portrait and landscape images must render undistorted.
- **Card label format**: thin red line on top; vehicle name; primary service in red caps (e.g., STAGE 1 GÜÇ YAZILIMI); optional secondary service line in gray.
- **Araç Tipleri section removed** (user request).
- **Testimonials**: user demanded removal of fake reviews; only real Google reviews acceptable. Section now links to official Google Business Profile ("Google'da Yorumları Gör"); star icons neutralized so they don't imply a real rating. Preferred future pattern: sliding-in cards from the side with visible stars, clearly sourced from Google.

## Decisions, constraints & rationale

- **Canonical domain**: `https://ozecu.com/` (non-www); `robots.txt` (allow all, sitemap ref); `sitemap.xml` only includes `/`.
- `index.html`: title `Bursa ECU Yazılımı ve Chip Tuning | OZECU`, meta description, canonical, OG (og:locale=tr_TR), Twitter Card, OG image `https://ozecu.com/images/logo61.jpeg`.
- JSON-LD `LocalBusiness`: phone +90 531 947 74 16, email info@ozecu.com, Instagram @oz.ecu, service area Bursa, 8 services in `OfferCatalog`. Unverified data (address, hours, ratings) intentionally excluded.
- www→non-www 301 must be configured at DNS/provider level (not possible in Bolt static hosting).
- **Gallery vehicles (7)**: BMW 520i F10 (Stage 1 + thermostat software, 103°C→95°C), BMW 316i F30, Renault Megane 3 Coupe 1.5 dCi, Fiat Albea 1.3 Multijet, Fiat Fiorino 1.3 Multijet, Audi A4 2.0 TDI (klape yazılım çözümü + P2015 DTC çözümü), Hyundai i30 1.6 CRDi (Stage 1; 128→160 HP; 260→340 Nm).
- Card labels use professional technical phrasing rather than raw user phrasing.
- **SEO pass done**: gallery semantically marked ("Bursa ECU Yazılımı Referansları"), hidden SEO text block + visual reference list on homepage, structured SEO data blocks.
- Tuning result values may be inferred by OZECU expertise when user asks.
- **Google reviews constraint**: Google Maps profile data (review texts/ratings) not accessible in this environment; assistant will not fabricate reviews. Awaiting user-provided real review content to add sliding star-rated cards.

## Open questions & assumptions

- Real Google review texts not yet provided; testimonials section currently only links out to the Google profile. Once provided, add sliding cards with stars.
- Clean up lingering imports/dead references to removed Araç Tipleri component in future passes.
- www→non-www 301 still pending at DNS/provider level; canonical mitigates only.
- OG image URL validity on live domain not independently verified.
- If real routes are added later, sitemap.xml and internal linking need updates.
- Gallery images assumed locally hosted; paths/optimization unverified beyond build success.
- Carousel auto-advance timing not user-specified; assumed acceptable.
- "Contain" sizing on black background: user may later prefer aspect-aware cropping; visual result not confirmed in live browser.