import { useState, useEffect } from "react";
import Logo from "./Logo";

type Cat = "binek" | "ticari" | "ismakine";

const categories: Record<Cat, { title: string; desc: string; img: string; alt: string }> = {
  binek: {
    title: "Binek Araçlar",
    desc: "Hatchback, sedan, crossover ve station wagon tüm binek araçlarda Stage 1–2 güç yazılımı, DPF, EGR, AdBlue ve DTC off çözümleri. Günlük kullanımda daha canlı gaz tepkisi, düşük yakıt tüketimi ve artan tork. Her marka ve modele özel mühendis haritası.",
    img: "/images/services/stage1/bursa-binek-arac-stage1-chip-tuning.png",
    alt: "Bursa binek araç Stage 1 ECU yazılımı — sedan hatchback chip tuning",
  },
  ticari: {
    title: "Ticari Araçlar",
    desc: "Panelvan, kamyonet, minivan ve filo araçlarında Stage 1 güç yazılımı, DPF, EGR, AdBlue ve DTC off çözümleri. Yük altında artan tork, düşen yakıt giderleri ve uzun ömürlü motor performansı. Tüm ticari dizel ve benzin modelleri desteklenir.",
    img: "/images/services/stage1/bursa-ticari-arac-ecu-yazilimi.png",
    alt: "Bursa ticari araç ECU yazılımı — panelvan kamyonet chip tuning",
  },
  ismakine: {
    title: "İş Makineleri",
    desc: "Traktör, ekskavatör, yükleyici, forklift ve tarım makinelerinde Stage 1 güç yazılımı, DPF, EGR, AdBlue ve DTC off çözümleri. Daha yüksek çekiş gücü, düşük yakıt tüketimi ve zorlu çalışma koşullarında artan verim. Tüm endüstriyel motor tipleri desteklenir.",
    img: "/images/vehicles/heavy-machinery/bursa-is-makinesi-ecu-yazilimi-traktor.jpg",
    alt: "Bursa iş makinesi ECU yazılımı — traktör ekskavatör motor performans yazılımı",
  },
};

export default function Vehicles() {
  const [active, setActive] = useState<Cat>("binek");
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.matchMedia("(max-width: 600px)").matches : false
  );
  const cat = categories[active];

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 600px)");
    const handler = () => setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <section id="araclar" style={{ background: "#0a0a0a", padding: "96px 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <p className="section-eyebrow reveal font-display">Araç Tipleri</p>
        <h2 className="section-title reveal font-display">
          Her Araca<br />Özel Çözüm
        </h2>
        <p className="section-sub reveal">
          Bursa ve Nilüfer'de binek, ticari ve iş makinelerinde ECU yazılımı uyguluyoruz. Kategori seçin, o sınıfta neler yaptığımızı görün.
        </p>

        <div className="cat-tabs reveal" style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 32, borderBottom: "1px solid #242424" }}>
          {(Object.keys(categories) as Cat[]).map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className="font-display cat-tab"
              style={{
                fontSize: isMobile ? 12 : 15,
                fontWeight: 700,
                letterSpacing: 1,
                textTransform: "uppercase",
                color: active === c ? "#fff" : "#888",
                background: "transparent",
                border: "none",
                padding: isMobile ? "10px 12px" : "12px 20px",
                cursor: "pointer",
                position: "relative",
                transition: "color 0.2s",
                borderBottom: active === c ? "2px solid #e8161e" : "2px solid transparent",
                flex: isMobile ? "1 1 auto" : "0 0 auto",
                textAlign: "center",
              }}
            >
              {categories[c].title}
            </button>
          ))}
        </div>

        <div key={active} style={{ animation: "fadeInPanel 0.5s ease" }}>
          <div
            style={{
              position: "relative",
              borderRadius: 6,
              overflow: "hidden",
              border: "1px solid #242424",
              marginBottom: 24,
              minHeight: isMobile ? 260 : 380,
            }}
          >
            <img
              src={cat.img}
              alt={cat.alt}
              loading="lazy"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                filter: "brightness(0.45) saturate(0.7)",
                transform: "scale(1.02)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.92) 100%)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: isMobile ? "20px 18px" : "32px 36px",
              }}
            >
              <h3 className="font-display" style={{ fontSize: isMobile ? 24 : 34, fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.5px", marginBottom: isMobile ? 8 : 10 }}>
                {cat.title}
              </h3>
              <p style={{ fontSize: isMobile ? 13 : 14, color: "#ccc", maxWidth: 620, lineHeight: 1.6 }}>{cat.desc}</p>
            </div>
            {/* Logo köşede */}
            <div style={{ position: "absolute", top: 12, right: 12, opacity: 0.9 }}>
              <Logo size={isMobile ? 50 : 70} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
