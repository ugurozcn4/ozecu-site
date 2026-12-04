# Project memory

## Product intent & audience

- **OZECU**: Bursa-based automotive ECU software & chip tuning service business.
- Target audience: vehicle owners in Bursa/Turkey seeking ECU programming, performance tuning, and related diagnostics.
- Single-page marketing site (SPA); navigation via in-page scroll links, no separate routes.
- Portfolio/showcase gallery of completed jobs (user-provided portrait photos of real vehicles).

## Brand personality & voice

- Turkish-language content (tr_TR locale).
- Professional, technical, service-oriented tone; user is sensitive to labels/copy feeling "amateur" — prefers polished, corporate phrasing (e.g., section descriptions rewritten in engineer-calibration language).
- Business name: **OZECU**; dark theme with brand red as accent color.

## Visual design & UX direction

- Existing design, colors, animations, components, and working functions are finalized — do not alter unless explicitly requested.
- Avoid touching unnecessary files when making targeted changes.
- **Gallery pattern** ("OZECU Tarafından İşlem Yapılan Araçlar", below "Araç Tipleri"): portrait 3:4 cards, uniform grid (2 cols mobile, 5 cols desktop), lazy-loaded images, hover = subtle zoom + brand-red border, bottom gradient overlay, single WhatsApp CTA ("Aracınız İçin Yazın"), "Referans Araçlar" eyebrow label.
- **Card label format (established)**: thin red line on top; vehicle name; primary service in red caps (e.g., STAGE 1 GÜÇ YAZILIMI); optional secondary service line in gray. Consistent across all cards.
- Portrait photos are the user's typical upload format — prefer 3:4 crops.

## Decisions, constraints & rationale

- **Canonical domain**: `https://ozecu.com/` (non-www); all SEO URLs consistent.
- `public/robots.txt` (allow all, sitemap ref); `public/sitemap.xml` only includes `/` — no fabricated pages.
- `index.html`: title `Bursa ECU Yazılımı ve Chip Tuning | OZECU`, meta description, canonical, OG (og:locale=tr_TR), Twitter Card, OG image `https://ozecu.com/images/logo61.jpeg`.
- JSON-LD `LocalBusiness`: phone +90 531 947 74 16, email info@ozecu.com, Instagram @oz.ecu, service area Bursa, 8 services in `OfferCatalog` (Stage 1, ECU Programlama, Bench İşlemleri, Şanzıman Yazılımı, AdBlue, DPF, EGR, Arıza Teşhisi).
- Intentionally excluded unverified data: physical address, working hours, ratings.
- www→non-www 301 must be configured at DNS/provider level (not possible in Bolt static hosting).
- **Gallery vehicles (7)**: BMW 520i F10 (Stage 1 + thermostat software, 103°C→95°C), BMW 316i F30, Renault Megane 3 Coupe 1.5 dCi, Fiat Albea 1.3 Multijet, Fiat Fiorino 1.3 Multijet, Audi A4 2.0 TDI (klape yazılım çözümü + P2015 DTC çözümü), **Hyundai i30 1.6 CRDi** (Stage 1; 128 HP→160 HP; tork OZECU'nun bilgisiyle 260 Nm→340 Nm olarak ayarlandı).
- Gallery card labels use professional technical phrasing (e.g., "Klape Yazılım Çözümü", "P2015 DTC Arıza Kodu Çözümü") rather than raw user phrasing.
- **SEO enhancement pass (gallery)**: gallery section semantically marked ("Bursa ECU Yazılımı Referansları" phrasing in heading/description), gallery tab label set to "Referans Araçlar", image alt texts enriched with local/service keywords, hidden SEO text block + visual reference list on homepage, and structured SEO data blocks added (3 SEO data blocks validated).
- Tork values for tuning results may be inferred/assigned by OZECU expertise when user asks ("sen bilgine göre ayarla").

## Open questions & assumptions

- Per-vehicle service labels: mostly assumed "Stage 1"; user may correct (e.g., DPF solutions). Confirmed details: BMW 520i thermostat; Audi A4 klape/P2015; Hyundai i30 128→160 HP with 260→340 Nm assigned per OZECU expertise.
- www→non-www 301 still pending at DNS/provider level; canonical mitigates only.
- OG image URL validity on live domain not independently verified.
- If real routes are added later, sitemap.xml and internal linking need updates.
- Gallery images assumed locally hosted; paths/optimization unverified beyond build success.
- New Hyundai gallery image files: local hosting/optimization assumed, not verified.