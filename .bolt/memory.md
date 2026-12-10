# Project memory

## Product intent & audience

- **OZECU**: Bursa-based automotive ECU software & chip tuning service business.
- Target audience: vehicle owners in Bursa/Turkey seeking ECU programming, performance tuning, and related diagnostics.
- Single-page marketing site (SPA); navigation via in-page scroll links, no separate routes.
- Portfolio/showcase of completed jobs (user-provided portrait photos of real vehicles).

## Brand personality & voice

- Turkish-language content (tr_TR locale).
- Professional, technical, service-oriented tone; user is sensitive to labels/copy feeling "amateur" — prefers polished, corporate phrasing (e.g., section descriptions rewritten in engineer-calibration language).
- Business name: **OZECU**; dark theme with brand red as accent color.

## Visual design & UX direction

- Existing design, colors, animations, components, and working functions are finalized — do not alter unless explicitly requested.
- Avoid touching unnecessary files when making targeted changes.
- **Gallery pattern (updated — replaced the grid)**: "OZECU Tarafından İşlem Yapılan Araçlar" section is now a **single-card auto-rotating horizontal carousel** (user-requested). One vehicle at a time, cards slide in from the edge with animation; auto-advance plus prev/next arrows and dot indicators. Card overlays show vehicle name, service(s), and technical results; portrait 3:4 imagery; section spacing/layout untouched. Below "Araç Tipleri" section, "Referans Araçlar" eyebrow label retained.
- **Card label format (established)**: thin red line on top; vehicle name; primary service in red caps (e.g., STAGE 1 GÜÇ YAZILIMI); optional secondary service line in gray.
- Portrait photos are the user's typical upload format — prefer 3:4 crops.

## Decisions, constraints & rationale

- **Canonical domain**: `https://ozecu.com/` (non-www); all SEO URLs consistent.
- `public/robots.txt` (allow all, sitemap ref); `public/sitemap.xml` only includes `/` — no fabricated pages.
- `index.html`: title `Bursa ECU Yazılımı ve Chip Tuning | OZECU`, meta description, canonical, OG (og:locale=tr_TR), Twitter Card, OG image `https://ozecu.com/images/logo61.jpeg`.
- JSON-LD `LocalBusiness`: phone +90 531 947 74 16, email info@ozecu.com, Instagram @oz.ecu, service area Bursa, 8 services in `OfferCatalog` (Stage 1, ECU Programlama, Bench İşlemleri, Şanzıman Yazılımı, AdBlue, DPF, EGR, Arıza Teşhisi).
- Intentionally excluded unverified data: physical address, working hours, ratings.
- www→non-www 301 must be configured at DNS/provider level (not possible in Bolt static hosting).
- **Gallery vehicles (7)**: BMW 520i F10 (Stage 1 + thermostat software, 103°C→95°C), BMW 316i F30, Renault Megane 3 Coupe 1.5 dCi, Fiat Albea 1.3 Multijet, Fiat Fiorino 1.3 Multijet, Audi A4 2.0 TDI (klape yazılım çözümü + P2015 DTC çözümü), Hyundai i30 1.6 CRDi (Stage 1; 128 HP→160 HP; tork OZECU'nun bilgisiyle 260 Nm→340 Nm olarak ayarlandı).
- Card labels use professional technical phrasing ("Klape Yazılım Çözümü", "P2015 DTC Arıza Kodu Çözümü") rather than raw user phrasing.
- **SEO enhancement pass**: gallery section semantically marked ("Bursa ECU Yazılımı Referansları" phrasing), tab label "Referans Araçlar", enriched alt texts, hidden SEO text block + visual reference list on homepage, structured SEO data blocks (3 validated).
- Tork values for tuning results may be inferred/assigned by OZECU expertise when user asks ("sen bilgine göre ayarla").
- **Gallery UX decision (explicit user request)**: replace the 5-column grid with the animated carousel so all cars appear one-by-one; layout must not be disturbed; labels (vehicle name + service) stay on the card.

## Open questions & assumptions

- Carousel live browser behavior visually unverified (build only); auto-advance interval/duration not user-specified — assume acceptable unless corrected.
- Per-vehicle service labels: mostly assumed "Stage 1"; user may correct. Confirmed: BMW 520i thermostat; Audi A4 klape/P2015; Hyundai i30 128→160 HP with 260→340 Nm per OZECU expertise.
- www→non-www 301 still pending at DNS/provider level; canonical mitigates only.
- OG image URL validity on live domain not independently verified.
- If real routes are added later, sitemap.xml and internal linking need updates.
- Gallery images assumed locally hosted; paths/optimization unverified beyond build success.