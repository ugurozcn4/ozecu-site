import { useEffect, useRef, useState } from "react";
import { CAR_DATABASE, BRANDS, calcStage1, type Fuel } from "../data/cars";

const WHATSAPP = "https://wa.me/905319477416";

interface CalcState {
  base: number;
  after: number;
  gain: number;
  pct: number;
  nm: number;
  nmAfter: number;
  nmGain: number;
  fuel: Fuel;
}

// Yumuşak sayaç animasyonu: hedef değere raf üstü ilerler
function useCountUp(target: number, duration = 900) {
  const [val, setVal] = useState(target);
  const raf = useRef<number>(0);
  const start = useRef<number>(0);

  useEffect(() => {
    const from = val;
    if (from === target) return;
    start.current = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - start.current) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(from + (target - from) * eased));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return val;
}

// Yarım kadran (180°): BaseHP -> AfterHP aralığını gösterir
function Gauge({ base, after, gain, pct }: { base: number; after: number; gain: number; pct: number }) {
  const half = Math.PI; // 180 derece
  const r = 84;
  const cx = 100;
  const cy = 100;
  const strokeW = 14;

  // Ark planı
  const arcStart = { x: cx - r, y: cy };
  const arcEnd = { x: cx + r, y: cy };

  // Progress: kazanım oranını göster (base -> after ölçeğinde)
  const progress = after > 0 ? (after - base) / Math.max(base, 1) : 0;
  const progressAngle = half * Math.min(1, Math.max(0, progress / 0.5)); // %50'ye kadar ölçekle
  const pEnd = {
    x: cx - r * Math.cos(progressAngle),
    y: cy - r * Math.sin(progressAngle),
  };
  const largeArc = progressAngle > half / 2 ? 1 : 0;

  const needleAngle = half * Math.min(1, Math.max(0, progress / 0.5));
  const needleEnd = {
    x: cx - (r - strokeW - 8) * Math.cos(needleAngle),
    y: cy - (r - strokeW - 8) * Math.sin(needleAngle),
  };

  const animatedGain = useCountUp(gain, 1200);
  const animatedAfter = useCountUp(after, 1200);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width="200" height="120" viewBox="0 0 200 120" role="img" aria-label={`Stage 1 sonrası tahmini güç ${after} HP`}>
        {/* Ark planı */}
        <path
          d={`M ${arcStart.x} ${arcStart.y} A ${r} ${r} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
          fill="none"
          stroke="#242424"
          strokeWidth={strokeW}
          strokeLinecap="round"
        />
        {/* Progress arkı (kırmızı, kazanım oranına göre) */}
        {progress > 0 && (
          <path
            d={`M ${arcStart.x} ${arcStart.y} A ${r} ${r} 0 ${largeArc} 1 ${pEnd.x} ${pEnd.y}`}
            fill="none"
            stroke="#e8161e"
            strokeWidth={strokeW}
            strokeLinecap="round"
            style={{
              filter: "drop-shadow(0 0 6px rgba(232,22,30,0.5))",
              transition: "d 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
        )}
        {/* İbre */}
        {progress > 0 && (
          <line
            x1={cx}
            y1={cy}
            x2={needleEnd.x}
            y2={needleEnd.y}
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              transformOrigin: `${cx}px ${cy}px`,
              transform: `rotate(${(needleAngle * 180) / Math.PI - 180}deg)`,
              transition: "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
        )}
        {/* Merkez nokta */}
        <circle cx={cx} cy={cy} r="6" fill="#e8161e" />
        {/* Kadran altı yazı */}
        <text x={cx} y={cy - 30} textAnchor="middle" fill="#e8161e" fontSize="28" fontWeight="900" fontFamily="'Barlow Condensed', sans-serif">
          +{animatedGain}
        </text>
        <text x={cx} y={cy - 14} textAnchor="middle" fill="#888" fontSize="9" letterSpacing="2" fontFamily="Inter, sans-serif">
          HP KAZANIM (%{pct})
        </text>
      </svg>
      <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div className="font-display" style={{ fontSize: 30, fontWeight: 900, color: "#fff", lineHeight: 1 }}>
            {base}
          </div>
          <div style={{ fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>
            Mevcut HP
          </div>
        </div>
        <div style={{ fontSize: 22, color: "#e8161e", fontWeight: 300 }}>→</div>
        <div style={{ textAlign: "center" }}>
          <div className="font-display" style={{ fontSize: 30, fontWeight: 900, color: "#e8161e", lineHeight: 1 }}>
            {animatedAfter}
          </div>
          <div style={{ fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>
            Tahmini HP
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Calculator() {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [version, setVersion] = useState("");
  const [result, setResult] = useState<CalcState | null>(null);

  const models = brand ? Object.keys(CAR_DATABASE[brand]).sort((a, b) => a.localeCompare(b, "tr")) : [];
  const versions = brand && model ? Object.keys(CAR_DATABASE[brand][model]) : [];

  const onBrand = (b: string) => {
    setBrand(b);
    setModel("");
    setVersion("");
    setResult(null);
  };

  const onModel = (m: string) => {
    setModel(m);
    setVersion("");
    setResult(null);
  };

  const onVersion = (v: string) => {
    setVersion(v);
    if (!brand || !model || !v) return;
    const data = CAR_DATABASE[brand][model][v];
    if (!data) return;
    const r = calcStage1(data.hp, data.nm, data.fuel, v);
    setResult({
      base: data.hp,
      after: r.after,
      gain: r.gain,
      pct: r.pct,
      nm: data.nm,
      nmAfter: r.nmAfter,
      nmGain: r.nmGain,
      fuel: data.fuel,
    });
  };

  return (
    <section id="hesap" style={{ background: "#0a0a0a", padding: "96px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <p className="section-eyebrow reveal font-display">Güç Hesaplayıcı</p>
        <h2 className="section-title reveal font-display">
          Aracınızın Kazanacağı<br />Gücü Hesaplayın
        </h2>
        <p className="section-sub reveal">
          Marka, model ve motor seçin — Stage 1 sonrası tahmini gücü anında görün. Tüm değerler gerçek fabrika HP'sine
          göre hesaplanır. Dizel turbo motorlarda %18-32, turbo benzinlerde %12-25, atmosferik benzinlerde %3-8 güç artışı.
        </p>

        <div className="calc-wrap reveal" style={{ background: "#181818", border: "1px solid #242424", borderRadius: 4, padding: 48, maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }} className="calc-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#888" }}>
                Araç Markası
              </label>
              <select
                value={brand}
                onChange={(e) => onBrand(e.target.value)}
                style={{
                  background: "#111",
                  border: "1.5px solid #242424",
                  color: "#fff",
                  padding: "12px 14px",
                  fontSize: 14,
                  fontFamily: "Inter, sans-serif",
                  borderRadius: 4,
                  width: "100%",
                  appearance: "none",
                  cursor: "pointer",
                }}
              >
                <option value="">Marka Seçiniz...</option>
                {BRANDS.map((b) => (
                  <option key={b} value={b} style={{ background: "#111" }}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#888" }}>
                Model / Seri
              </label>
              <select
                value={model}
                onChange={(e) => onModel(e.target.value)}
                disabled={!brand}
                style={{
                  background: "#111",
                  border: "1.5px solid #242424",
                  color: "#fff",
                  padding: "12px 14px",
                  fontSize: 14,
                  fontFamily: "Inter, sans-serif",
                  borderRadius: 4,
                  width: "100%",
                  appearance: "none",
                  cursor: brand ? "pointer" : "not-allowed",
                  opacity: brand ? 1 : 0.5,
                }}
              >
                <option value="">{brand ? "Model Seçiniz..." : "Önce Marka Seçin"}</option>
                {models.map((mo) => (
                  <option key={mo} value={mo} style={{ background: "#111" }}>
                    {mo}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, gridColumn: "1 / -1" }}>
              <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#888" }}>
                Motor / Versiyon
              </label>
              <select
                value={version}
                onChange={(e) => onVersion(e.target.value)}
                disabled={!brand || !model}
                style={{
                  background: "#111",
                  border: "1.5px solid #242424",
                  color: "#fff",
                  padding: "12px 14px",
                  fontSize: 14,
                  fontFamily: "Inter, sans-serif",
                  borderRadius: 4,
                  width: "100%",
                  appearance: "none",
                  cursor: brand && model ? "pointer" : "not-allowed",
                  opacity: brand && model ? 1 : 0.5,
                }}
              >
                <option value="">{brand && model ? "Versiyon Seçiniz..." : "Önce Model Seçin"}</option>
                {versions.map((v) => (
                  <option key={v} value={v} style={{ background: "#111" }}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <div
                className="font-display"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: "#e8161e",
                  border: "1px solid rgba(232,22,30,0.35)",
                  background: "rgba(232,22,30,0.06)",
                  padding: "12px 16px",
                  borderRadius: 4,
                }}
              >
                ⚡ Hesaplama Stage 1 güç yazılımına göre yapılır
              </div>
            </div>
          </div>

          {result && result.fuel !== "elektrik" && (
            <div
              style={{
                padding: 28,
                background: "rgba(232,22,30,0.05)",
                border: "1px solid rgba(232,22,30,0.15)",
                borderRadius: 4,
                marginBottom: 20,
                animation: "fadeInPanel 0.4s ease",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
              className="calc-result"
            >
              <Gauge base={result.base} after={result.after} gain={result.gain} pct={result.pct} />
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  paddingTop: 16,
                  borderTop: "1px solid rgba(232,22,30,0.15)",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div className="font-display" style={{ fontSize: 24, fontWeight: 800, color: "#fff", lineHeight: 1 }}>
                    {result.nm} <span style={{ color: "#e8161e" }}>→ {result.nmAfter}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>
                    Tork (Nm) · +{result.nmGain} Nm
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div className="font-display" style={{ fontSize: 24, fontWeight: 800, color: "#e8161e", lineHeight: 1 }}>
                    %{result.pct}
                  </div>
                  <div style={{ fontSize: 11, color: "#888", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>
                    Güç Artışı
                  </div>
                </div>
              </div>
            </div>
          )}

          {result && result.fuel === "elektrik" && (
            <p style={{ fontSize: 13, color: "#f59e0b", textAlign: "center", marginBottom: 12 }}>
              Elektrikli araçlarda ECU güç yazılımı yapılmaz.
            </p>
          )}

          <p style={{ fontSize: 12, color: "#888", textAlign: "center", lineHeight: 1.6 }}>
            * Değerler tahminî aralıklardır. Gerçek sonuçlar araca ve mevcut modifikasyonlara göre değişir. Kesin değer
            için <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: "#e8161e" }}>WhatsApp'tan bilgi alın</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
