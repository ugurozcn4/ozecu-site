import { useState, useEffect } from "react";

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
];

export default function Gallery() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.matchMedia("(max-width: 600px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section id="galeri" style={{ background: "#0a0a0a", padding: "96px 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <p className="section-eyebrow reveal font-display">Referans Araçlar</p>
        <h2 className="section-title reveal font-display">
          OZECU Tarafından İşlem Yapılan<br />Araçlar
        </h2>
        <p className="section-sub reveal">
          Bursa'da hizmet veren atölyemizde ECU yazılımı, Stage 1 chip tuning ve termostat kalibrasyonu
          uyguladığımız araçlardan bazıları. Her araç, motor donanımına ve ECU haritasına göre birebir
          hazırlanır; orijinal yazılım her zaman yedeklenir.
        </p>

        <div
          className="reveal"
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(5, 1fr)",
            gap: isMobile ? 10 : 16,
          }}
        >
          {works.map((w, i) => (
            <figure
              key={w.img}
              className="gallery-card"
              style={{
                margin: 0,
                position: "relative",
                borderRadius: 6,
                overflow: "hidden",
                border: "1px solid #242424",
                background: "#111",
                transitionDelay: `${i * 0.06}s`,
              }}
            >
              <img
                src={w.img}
                alt={w.alt}
                loading="lazy"
                decoding="async"
                width={w.w}
                height={w.h}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  aspectRatio: "3 / 4",
                }}
              />
              <figcaption
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  padding: isMobile ? "24px 10px 10px" : "40px 14px 14px",
                  background: "linear-gradient(180deg, transparent 0%, rgba(10,10,10,0.92) 100%)",
                }}
              >
                <div style={{ width: 18, height: 2, background: "#e8161e", marginBottom: isMobile ? 5 : 7 }} />
                <div
                  className="font-display"
                  style={{
                    fontSize: isMobile ? 14 : 17,
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: 0.5,
                    color: "#fff",
                    lineHeight: 1.2,
                  }}
                >
                  {w.title}
                </div>
                <div
                  style={{
                    fontSize: isMobile ? 10 : 11,
                    color: "#e8161e",
                    fontWeight: 600,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    marginTop: 3,
                  }}
                >
                  {w.process}
                </div>
                {w.extra && (
                  <div
                    style={{
                      fontSize: isMobile ? 9 : 10,
                      color: "#aaa",
                      fontWeight: 500,
                      letterSpacing: 0.5,
                      marginTop: 2,
                    }}
                  >
                    {w.extra}
                  </div>
                )}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="reveal" style={{ marginTop: 40, display: "flex", justifyContent: "center" }}>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display"
            style={{
              background: "#e8161e",
              color: "#fff",
              textDecoration: "none",
              padding: "13px 28px",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
              borderRadius: 4,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s",
            }}
          >
            Aracınız İçin Yazın
          </a>
        </div>
      </div>
    </section>
  );
}
