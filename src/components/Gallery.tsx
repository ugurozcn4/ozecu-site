import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WHATSAPP = "https://wa.me/905319477416";

type Work = { img: string; title: string; process: string; extra?: string; alt: string; w: number; h: number };

const works: Work[] = [
  {
    img: "/images/vehicles/520i_f10.jpeg",
    title: "BMW 520i F10",
    process: "Stage 1 Güç Yazılımı",
    extra: "Termostat Yazılımı · 103°C → 95°C",
    alt: "BMW 520i F10 Stage 1 güç yazılımı ve termostat yazılımı — Bursa OZECU chip tuning",
    w: 1206,
    h: 1494,
  },
  {
    img: "/images/vehicles/316i_f30.jpeg",
    title: "BMW 316i F30",
    process: "Stage 1 Güç Yazılımı",
    alt: "BMW 316i F30 ECU yazılımı — Bursa OZECU chip tuning",
    w: 1206,
    h: 1490,
  },
  {
    img: "/images/vehicles/1.5dci_megane3_coupe.jpeg",
    title: "Renault Megane 3 Coupe",
    process: "Stage 1 Güç Yazılımı · 1.5 dCi",
    alt: "Renault Megane 3 Coupe 1.5 dCi güç yazılımı — Bursa OZECU chip tuning",
    w: 1206,
    h: 1497,
  },
  {
    img: "/images/vehicles/1.3mjet_albea.jpeg",
    title: "Fiat Albea",
    process: "Stage 1 Güç Yazılımı · 1.3 Multijet",
    alt: "Fiat Albea 1.3 Multijet ECU yazılımı — Bursa OZECU chip tuning",
    w: 1536,
    h: 2048,
  },
  {
    img: "/images/vehicles/1.3mjet_fiorino.jpeg",
    title: "Fiat Fiorino",
    process: "Stage 1 Güç Yazılımı · 1.3 Multijet",
    alt: "Fiat Fiorino 1.3 Multijet Stage 1 yazılım — Bursa OZECU chip tuning",
    w: 1536,
    h: 2048,
  },
  {
    img: "/images/vehicles/audi_a4_2.0tdi.jpeg",
    title: "Audi A4 2.0 TDI",
    process: "Klape Yazılım Çözümü",
    extra: "P2015 DTC Arıza Kodu Çözümü",
    alt: "Audi A4 2.0 TDI klape yazılımı ve P2015 arıza kodu çözümü — Bursa OZECU",
    w: 1206,
    h: 1496,
  },
  {
    img: "/images/vehicles/i30_1.6crdi.jpeg",
    title: "Hyundai i30 1.6 CRDi",
    process: "Stage 1 Güç Yazılımı",
    extra: "128 HP → 160 HP · 260 Nm → 340 Nm",
    alt: "Hyundai i30 1.6 CRDi Stage 1 güç yazılımı, 128 HP'den 160 HP'ye — Bursa OZECU",
    w: 1206,
    h: 1010,
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.matchMedia("(max-width: 600px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % works.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const previous = () => {
    setActiveIndex((current) => (current - 1 + works.length) % works.length);
  };

  const next = () => {
    setActiveIndex((current) => (current + 1) % works.length);
  };

  return (
    <section id="galeri" aria-labelledby="gallery-title" style={{ background: "#0a0a0a", padding: "96px 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <p className="section-eyebrow reveal font-display">Bursa ECU Yazılımı Referansları</p>
        <h2 id="gallery-title" className="section-title reveal font-display">
          OZECU Tarafından İşlem Yapılan<br />Araçlar
        </h2>
        <p className="section-sub reveal">
          Bursa'da ECU yazılımı, Stage 1 chip tuning, termostat kalibrasyonu ve DTC arıza çözümleri
          uyguladığımız gerçek araçlardan bazıları. Her çalışma, motor donanımına ve ECU haritasına göre
          hazırlanır; orijinal yazılım her zaman yedeklenir.
        </p>

        <div
          className="gallery-carousel reveal"
          role="region"
          aria-roledescription="carousel"
          aria-label="OZECU tarafından işlem yapılan araçlar"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ position: "relative" }}
        >
          <div style={{ overflow: "hidden", border: "1px solid #242424", borderRadius: 8, background: "#111" }}>
            <div
              style={{
                display: "flex",
                transform: `translateX(-${activeIndex * 100}%)`,
                transition: "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
                willChange: "transform",
              }}
            >
              {works.map((work, index) => (
                <figure
                  key={work.img}
                  itemScope
                  itemType="https://schema.org/ImageObject"
                  aria-hidden={index !== activeIndex}
                  className="gallery-card"
                  style={{
                    margin: 0,
                    flex: "0 0 100%",
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 0.9fr) minmax(0, 1.1fr)",
                    minHeight: isMobile ? 0 : 430,
                    background: "#111",
                  }}
                >
                  <div style={{ position: "relative", minHeight: isMobile ? 300 : 430, overflow: "hidden" }}>
                    <img
                      src={work.img}
                      alt={work.alt}
                      itemProp="contentUrl"
                      loading="lazy"
                      decoding="async"
                      width={work.w}
                      height={work.h}
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        minHeight: isMobile ? 300 : 430,
                        objectFit: "cover",
                        objectPosition: "center",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: isMobile
                          ? "linear-gradient(180deg, transparent 50%, rgba(10,10,10,0.45) 100%)"
                          : "linear-gradient(90deg, transparent 55%, rgba(17,17,17,0.75) 100%)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>

                  <figcaption
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      padding: isMobile ? "24px 22px 30px" : "44px 64px 44px 48px",
                      position: "relative",
                    }}
                  >
                    <div style={{ color: "#e8161e", fontSize: 11, fontWeight: 700, letterSpacing: 2, marginBottom: 18 }}>
                      {String(index + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")} · REFERANS ARAÇ
                    </div>
                    <div style={{ width: 32, height: 3, background: "#e8161e", marginBottom: 18 }} />
                    <div
                      itemProp="caption"
                      className="font-display"
                      style={{ fontSize: isMobile ? 30 : 48, fontWeight: 900, textTransform: "uppercase", letterSpacing: -0.5, color: "#fff", lineHeight: 0.98, maxWidth: 420 }}
                    >
                      {work.title}
                    </div>
                    <div className="font-display" style={{ fontSize: isMobile ? 15 : 18, color: "#e8161e", fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase", marginTop: 18 }}>
                      {work.process}
                    </div>
                    {work.extra && (
                      <div style={{ fontSize: isMobile ? 13 : 14, color: "#aaa", fontWeight: 500, letterSpacing: 0.4, marginTop: 8 }}>
                        {work.extra}
                      </div>
                    )}
                    <div style={{ width: 56, height: 1, background: "#333", margin: isMobile ? "24px 0 0" : "34px 0 0" }} />
                    <div style={{ fontSize: 12, color: "#777", letterSpacing: 1, textTransform: "uppercase", marginTop: 12 }}>
                      ECU Yazılımı · Bursa / Nilüfer
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={previous}
            aria-label="Önceki referans araç"
            className="gallery-arrow"
            style={{ position: "absolute", top: "50%", left: isMobile ? 10 : 18, transform: "translateY(-50%)", width: 40, height: 40, border: "1px solid rgba(255,255,255,0.25)", borderRadius: "50%", background: "rgba(10,10,10,0.72)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 2 }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Sonraki referans araç"
            className="gallery-arrow"
            style={{ position: "absolute", top: "50%", right: isMobile ? 10 : 18, transform: "translateY(-50%)", width: 40, height: 40, border: "1px solid rgba(255,255,255,0.25)", borderRadius: "50%", background: "rgba(10,10,10,0.72)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 2 }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="reveal" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, marginTop: 22 }}>
          {works.map((work, index) => (
            <button
              key={work.img}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${work.title} referansını göster`}
              aria-current={index === activeIndex}
              style={{ width: index === activeIndex ? 28 : 8, height: 8, padding: 0, border: "none", borderRadius: 8, background: index === activeIndex ? "#e8161e" : "#3a3a3a", cursor: "pointer", transition: "all 0.3s" }}
            />
          ))}
        </div>

        <div className="reveal" style={{ marginTop: 36, display: "flex", justifyContent: "center" }}>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display"
            style={{ background: "#e8161e", color: "#fff", textDecoration: "none", padding: "13px 28px", fontSize: 15, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 8, transition: "all 0.2s" }}
          >
            Aracınız İçin Yazın
          </a>
        </div>
      </div>
    </section>
  );
}
