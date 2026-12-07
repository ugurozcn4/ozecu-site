import Logo from "./Logo";

const services = [
  {
    tag: "Stage 1",
    title: "Stage 1 Güç Yazılımı",
    desc: "Fabrika donanımıyla maksimum performans. Ek parça gerektirmez, günlük kullanıma uygundur. Her araca özel mühendis haritası.",
    badge: "Ortalama %20 performans artışı · %15'e varan yakıt tasarrufu",
    img: "/images/services/stage1/bursa-stage1-ecu-guc-yazilimi.png",
    alt: "Bursa Stage 1 ECU güç yazılımı — profesyonel chip tuning",
    showLogo: false,
  },
  {
    tag: "TCU",
    title: "Şanzıman Yazılımı (TCU)",
    desc: "Vites geçiş sürelerini kısaltır, vuruş azaltır ve gaz tepkisini iyileştirir. Otomatik ve DCT şanzımanlarda performans artışı.",
    badge: "DCT ve otomatik şanzımanlar",
    img: "/images/vehicles/interior/bursa-sanziman-yazilimi-dsg-dct-tcu.jpg",
    alt: "Bursa otomatik şanzıman yazılımı — DSG DCT TCU optimizasyonu",
    showLogo: false,
  },
  {
    tag: "AdBlue",
    title: "AdBlue Çözümü",
    desc: "SCR katalizör, AdBlue pompası veya sensör arızalarında yazılım seviyesinde kalıcı çözüm. Güç kısıtlamasını kaldırır. Euro 5/6 desteği.",
    badge: "Tüm ticari ve binek dizel modeller",
    img: "/images/services/stage1/bursa-adblue-cozumu-scr-yazilim.jpg",
    alt: "Bursa AdBlue çözümü — SCR katalizör arıza yazılım çözümü",
    showLogo: false,
  },
  {
    tag: "DPF",
    title: "DPF / FAP Çözümü",
    desc: "Tıkanan dizel partikül filtresi, rejenere ışığı ve kara duman sorunlarında yazılım devre dışı bırakma. Kalıcı çözüm.",
    badge: "Tüm dizel motor tipleri desteklenir",
    img: "/images/services/stage1/bursa-dpf-fap-cozumu-partikul-filtre.jpg",
    alt: "Bursa DPF FAP çözümü — dizel partikül filtresi yazılım kapatma",
    showLogo: false,
  },
  {
    tag: "EGR",
    title: "EGR Kapatma",
    desc: "EGR valfinden kaynaklanan titreme, çekiş problemi ve arıza kodlarını yazılım seviyesinde kalıcı olarak giderir.",
    badge: "Mekanik ve yazılım EGR arızaları",
    img: "/images/vehicles/interior/bursa-egr-kapatma-yazilim-cozumu.jpeg",
    alt: "Bursa EGR kapatma — EGR valf arıza yazılım çözümü",
    showLogo: false,
  },
  {
    tag: "Teşhis",
    title: "Arıza Teşhisi",
    desc: "OBD2 ve profesyonel teşhis cihazlarıyla kapsamlı tarama, arıza kodu okuma ve ECU versiyon analizi.",
    badge: "VAG, BMW, Ford, Mercedes, Fiat ve diğerleri",
    img: "/images/vehicles/dashboard/bursa-ariza-teshisi-obd2-dtc-okuma.jpg",
    alt: "Bursa ECU arıza teşhisi — OBD2 DTC arıza kodu okuma",
    showLogo: false,
  },
];

export default function Services() {
  return (
    <section id="hizmetler" style={{ background: "#111", padding: "96px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <p className="section-eyebrow reveal font-display">Bursa Chip Tuning Hizmetleri</p>
        <h2 className="section-title reveal font-display">
          Tüm Güç Yazılımı<br />Çözümleri
        </h2>
        <p className="section-sub reveal">
          Bursa ve Nilüfer'de Stage 1 güç yazılımı, TCU/DSG şanzıman yazılımı, DPF-EGR-AdBlue çözümleri ve arıza teşhisi dahil tam kapsamlı ECU hizmeti. Her marka ve modele özel harita yazılımı.
          Güvenli, sorunsuz, mühendis onaylı.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }} className="services-grid">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`service-card reveal ${i % 3 === 1 ? "reveal-delay-1" : i % 3 === 2 ? "reveal-delay-2" : ""}`}
              style={{
                background: "#181818",
                padding: "36px 32px",
                border: "1px solid #242424",
                transition: "all 0.3s",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 160,
                  borderRadius: 6,
                  overflow: "hidden",
                  marginBottom: 20,
                  position: "relative",
                  border: "1px solid rgba(232,22,30,0.2)",
                }}
              >
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  width={400}
                  height={160}
                  style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.6) saturate(0.8)", transition: "all .4s" }}
                />
                <span
                  className="font-display"
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "#fff",
                    background: "rgba(232,22,30,0.85)",
                    padding: "3px 9px",
                    borderRadius: 3,
                  }}
                >
                  {s.tag}
                </span>
                {s.showLogo && (
                  <div style={{ position: "absolute", bottom: 8, right: 8, opacity: 0.85 }}>
                    <Logo size={48} />
                  </div>
                )}
              </div>
              <h3 className="font-display" style={{ fontSize: 22, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 14, color: "#888", lineHeight: 1.6, marginBottom: 14 }}>{s.desc}</p>
              <div className="font-display" style={{ fontSize: 13, fontWeight: 600, color: "#e8161e", letterSpacing: 0.5 }}>
                {s.badge}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
