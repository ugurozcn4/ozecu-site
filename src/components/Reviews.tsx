import { ExternalLink, Star } from "lucide-react";

const MAPS = "https://maps.app.goo.gl/ybMgoK1XUkjtSgTo6";

export default function Reviews() {
  return (
    <section id="yorumlar" style={{ background: "#0a0a0a", padding: "96px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <p className="section-eyebrow reveal font-display">Google Yorumları</p>
        <h2 className="section-title reveal font-display">
          Gerçek Müşteri<br />Deneyimleri
        </h2>
        <p className="section-sub reveal">
          OZECU hakkındaki güncel müşteri yorumlarını ve yıldız puanını doğrudan Google İşletme Profilimizde
          görüntüleyebilirsiniz.
        </p>

        <div
          className="reveal"
          style={{
            maxWidth: 760,
            margin: "0 auto",
            background: "#181818",
            border: "1px solid #242424",
            borderRadius: 8,
            padding: "40px 32px",
            textAlign: "center",
            boxShadow: "0 18px 50px rgba(0,0,0,0.25)",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              color: "#fff",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 30,
                height: 30,
                borderRadius: 6,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#fff",
                color: "#4285f4",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              G
            </span>
            Google İşletme Profili
          </div>

          <h3 className="font-display" style={{ fontSize: 30, fontWeight: 800, textTransform: "uppercase", margin: "24px 0 12px" }}>
            Yorumları Google'da okuyun
          </h3>
          <p style={{ maxWidth: 540, margin: "0 auto", color: "#aaa", fontSize: 14, lineHeight: 1.7 }}>
            Burada yalnızca doğrulanabilir Google yorumlarını kullanıyoruz. Güncel yıldız puanı, yorum tarihi
            ve müşteri değerlendirmeleri için resmi Google profilimizi ziyaret edin.
          </p>

          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 5, margin: "24px 0 28px" }} aria-label="Google yıldız puanı Google profilinde görüntülenir">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} size={20} color="#777" strokeWidth={1.8} />
            ))}
            <span style={{ color: "#888", fontSize: 12, marginLeft: 8 }}>Güncel puan Google profilinde</span>
          </div>

          <a
            href={MAPS}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              background: "#e8161e",
              color: "#fff",
              textDecoration: "none",
              padding: "14px 24px",
              borderRadius: 4,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 1.2,
              textTransform: "uppercase",
            }}
          >
            Google'da Yorumları Gör
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
