import { useState, useRef, useEffect } from "react";
import { MessageCircle, Bot, X, Send } from "lucide-react";

interface Msg {
  role: "bot" | "user";
  text: string;
}

function getPowerInfo(motor: string): string {
  const q = motor.toLowerCase();
  if (/(1\.5\s*dci|dci|1\.5\s*dizel)/.test(q)) {
    return "1.5 dCi motorlar Stage 1 ile genellikle 25–35 HP arası güç artışı sağlar. Tork artışı sayesinde sollamalar çok daha rahat olur. Yakıtta %15'e varan tasarruf imkanı var.";
  }
  if (/(1\.6\s*tdi|1\.9\s*tdi|2\.0\s*tdi|tdi)/.test(q)) {
    return "TDI motorlar Stage 1 ile genellikle 30–40 HP arası güç artışı sağlar. 2.0 TDI'lerde bu değer 40 HP'ye kadar çıkabilir. Tork artışı çok belirgin olur.";
  }
  if (/(1\.6\s*d|2\.0\s*d|3\.0\s*d|xdrive|bmw)/.test(q)) {
    return "BMW dizel motorlar Stage 1 ile 30–50 HP arası güç artışı sağlar. Özellikle 2.0d ve 3.0d motorlarda tork artışı çok belirgin olur.";
  }
  if (/(mercedes|merc|cdi|om6|om65)/.test(q)) {
    return "Mercedes CDI motorlar Stage 1 ile 25–40 HP arası güç artışı sağlar. OM651 ve OM654 motorlarda verim çok yüksektir.";
  }
  if (/(ford|tdci|ecoboost|ecoblue)/.test(q)) {
    return "Ford TDCi ve EcoBlue motorlar Stage 1 ile 25–35 HP arası güç artışı sağlar. 2.0 EcoBlue motorlarda bu değer 40 HP'ye yaklaşabilir.";
  }
  if (/(opel|vauxhall|cdti)/.test(q)) {
    return "Opel CDTI motorlar Stage 1 ile 25–35 HP arası güç artışı sağlar. 2.0 CDTI motorlarda tork artışı çok belirgin olur.";
  }
  if (/(fiat|alfa|romeo|multijet|jtd)/.test(q)) {
    return "Fiat/Alfa Multijet motorlar Stage 1 ile 20–30 HP arası güç artışı sağlar. 1.6 ve 2.0 Multijet motorlarda verim iyi olur.";
  }
  if (/(hyundai|kia|crdi)/.test(q)) {
    return "Hyundai/Kia CRDi motorlar Stage 1 ile 25–35 HP arası güç artışı sağlar. Tucson ve Sportage modellerinde çok memnuniyet var.";
  }
  if (/(peugeot|citroen|hdi|bluehdi)/.test(q)) {
    return "Peugeot/Citroen HDi/BlueHDi motorlar Stage 1 ile 25–35 HP arası güç artışı sağlar. 1.6 ve 2.0 HDi motorlarda verim yüksektir.";
  }
  if (/(toyota|d-4d|d4d)/.test(q)) {
    return "Toyota D-4D motorlar Stage 1 ile 20–30 HP arası güç artışı sağlar. Japon motorlar genellikle sağlam yapılıdır, güvenli artış yapılır.";
  }
  if (/(benzin|tsi|tfsi|fsi|mpi|gdi|turbo|ecoboost)/.test(q)) {
    return "Benzinli ve turbo benzinli motorlar Stage 1 ile 20–40 HP arası güç artışı sağlar. TSI ve TFSI motorlarda verim çok yüksektir.";
  }
  if (/(transit|sprinter|ducato|jumper|master|trafic|vivaro|panelvan|ticari)/.test(q)) {
    return "Ticari araçlarda Stage 1 ile 25–35 HP arası güç artışı sağlar. Yük altında çekiş çok daha iyi olur, yakıtta tasarruf sağlanır.";
  }
  if (/(traktor|traktör|ekskavator|yukleyici|forklift|ismakine|tarim)/.test(q)) {
    return "İş makinelerinde Stage 1 ile 20–40 HP arası güç artışı sağlar. Çekiş gücü artar, zorlu koşullarda performans iyileşir.";
  }
  return "Stage 1 güç yazılımı genellikle %25'e varan güç artışı sağlar. Aracınızın motor tipine göre net bir tahmin için bana marka ve modelini yazabilirsiniz.";
}

function generateReply(input: string): string {
  const q = input.toLowerCase().trim();

  if (/(fiyat|ücret|kaç para|ne kadar|kaç tl|cost|price|kaç lira)/.test(q)) {
    return "Fiyat konusunda kesin bilgiyi WhatsApp üzerinden verebiliyoruz çünkü her aracın motor tipi ve durumuna göre fiyat değişiyor. Aracınızın marka, model ve motor bilgisini 0531 947 74 16 numaralı WhatsApp hattımıza yazın, size özel net fiyatı hemen iletelim.";
  }
  if (/(randevu|rezervasyon|ne zaman gelebilir|randevu al)/.test(q)) {
    return "Randevu için WhatsApp (0531 947 74 16) üzerinden aracınızın marka, model, yıl ve yapılmasını istediğiniz işlemi yazmanız yeterli. Hafta içi 09:00–17:00, Cumartesi 10:00–14:00 arası hizmet veriyoruz.";
  }
  if (/(aracım|arabam|motorum|1\.5|1\.6|2\.0|dci|tdi|cdi|tdci|hdi|multijet|crdi|benzin|dizel)/.test(q)) {
    return getPowerInfo(q);
  }
  if (/(stage\s*1|güç yazılım|chiptuning|chip tuning|performans)/.test(q)) {
    return "Stage 1 güç yazılımı fabrika donanımıyla yapılır, ek parça gerektirmez. %25'e varan güç artışı sağlar. Yakıt tüketiminde %15'e varan tasarruf imkanı var. Aracınızın motor tipini yazarsanız size özel tahmin verebilirim.";
  }
  if (/(stage\s*2)/.test(q)) {
    return "Stage 2 donanım yükseltmesi gerektirdiği için (intercooler, downpipe vb.) bu konuyu WhatsApp üzerinden detaylı görüşmek daha doğru olur. 0531 947 74 16 numarasına yazabilirsiniz.";
  }
  if (/(stage\s*3)/.test(q)) {
    return "Stage 3 otomobil sporları için detaylı ve maliyetli bir işlem. Turbo, enjektör ve soğutma yükseltmeleri gerektirir. Detaylı bilgi için WhatsApp: 0531 947 74 16.";
  }
  if (/(dpf|fap|partikül)/.test(q)) {
    return "DPF (Dizel Partikül Filtresi) arızalarında yazılım seviyesinde kalıcı çözüm sunuyoruz. Tıkanan filtre, rejenere ışığı ve arıza kodları için yazılım devre dışı bırakma işlemi yapıyoruz. Tüm dizel motor tiplerini destekliyoruz.";
  }
  if (/(adblue|urea|scr)/.test(q)) {
    return "AdBlue/SCR arızalarında yazılım seviyesinde kalıcı çözüm sağlıyoruz. Pompa, sensör veya katalizör arızalarında güç kısıtlamasını kaldırıyoruz. Euro 5 ve Euro 6 tüm dizel modelleri destekliyoruz.";
  }
  if (/(egr|egzoz gaz)/.test(q)) {
    return "EGR valfi arızalarından kaynaklanan titreme, güç kaybı ve arıza ışıklarını yazılım seviyesinde kalıcı olarak gideriyoruz. Parça değişimine gerek kalmadan çözüm mümkün.";
  }
  if (/(yakıt|tüketim|mazot|motorin)/.test(q)) {
    return "Stage 1 yazılımı sonrası yakıt tüketiminde %15'e varan tasarruf sağlanabiliyor. Daha verimli yanma ve optimize turbo basıncı sayesinde, aynı güçte daha az yakıt harcıyorsunuz.";
  }
  if (/(garanti|geri dönüş|oem|fabrika)/.test(q)) {
    return "İstediğinizde aracınızın orijinal fabrika yazılımına geri dönüş yapabiliyoruz. OEM yedek her işlemde saklanır. Yazılım garantisi ve satış sonrası teknik destek sunuyoruz.";
  }
  if (/(ne kadar sürer|süre|kaç saat|ne zaman biter)/.test(q)) {
    return "Stage 1 yazılımı genellikle 1–3 saat içinde tamamlanır. DPF, AdBlue ve EGR çözümleri ortalama 1–2 saat sürer. Aracın ECU tipine göre süre değişebilir.";
  }
  if (/(nerede|konum|adres|lokasyon)/.test(q)) {
    return "Adres ve yol tarifi için WhatsApp üzerinden iletişime geçebilirsiniz: 0531 947 74 16. Ayrıca web sitesindeki İletişim bölümünde Google Maps butonundan yol tarifi alabilirsiniz.";
  }
  if (/(saat|açık|kapalı|ne zaman çalış)/.test(q)) {
    return "Hafta içi 09:00–17:00, Cumartesi 10:00–14:00 arası açığız. Pazar günü kapalıyız. Randevu için WhatsApp: 0531 947 74 16.";
  }
  if (/(merhaba|selam|günaydın|iyi akşam|naber|nasılsın)/.test(q)) {
    return "Merhaba! OZECU asistanına hoş geldiniz. Araç ECU yazılımı, Stage 1, DPF, AdBlue, EGR veya randevu hakkında size nasıl yardımcı olabilirim? Aracınızın motor tipini yazarsanız size özel bilgi verebilirim.";
  }
  if (/(teşekkür|sağ ol|eyvallah|thanks)/.test(q)) {
    return "Rica ederim! Başka bir sorunda buradayım. Aracın için WhatsApp'tan da bize ulaşabilirsin: 0531 947 74 16.";
  }
  if (/(iletişim|telefon|numara|whatsapp|insta|e-posta|mail)/.test(q)) {
    return "Bize şu kanallardan ulaşabilirsin:\nTelefon/WhatsApp: 0531 947 74 16\nE-posta: info@ozecu.com\nInstagram: @oz.ecu";
  }
  return "Sorunu tam anlayamadım ama sana yardımcı olmak isterim! Stage 1 güç yazılımı, DPF, AdBlue, EGR çözümleri, randevu veya aracına özel bilgi için bana yazabilirsin. Aracınızın motor tipini yazarsanız size özel tahmin verebilirim. Fiyat için WhatsApp: 0531 947 74 16.";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: "Merhaba! Ben OZECU'nun asistanıyım. Araç ECU yazılımı, Stage 1, DPF/AdBlue/EGR çözümleri ve randevu hakkında sorularını yanıtlarım. Aracınızın motor tipini yazarsanız size özel bilgi verebilirim. Nasıl yardımcı olabilirim?",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    const msg = input.trim();
    if (!msg) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setTyping(true);
    setTimeout(() => {
      const reply = generateReply(msg);
      setTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    }, 700 + Math.random() * 600);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Yapay Zeka Asistan"
        style={{
          position: "fixed",
          bottom: 28,
          right: 28,
          zIndex: 500,
          width: 60,
          height: 60,
          background: "#e8161e",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "chatPulse 2.5s ease-in-out infinite",
          transition: "all 0.2s",
        }}
      >
        {open ? <X size={24} color="#fff" /> : <MessageCircle size={26} color="#fff" />}
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 100,
            right: 28,
            zIndex: 500,
            width: 380,
            maxWidth: "calc(100vw - 32px)",
            height: 560,
            maxHeight: "70vh",
            background: "#181818",
            border: "1px solid #242424",
            borderRadius: 12,
            boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            animation: "fadeInPanel 0.25s ease",
          }}
        >
          <div
            style={{
              background: "#111",
              borderBottom: "1px solid #242424",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                background: "linear-gradient(135deg, #e8161e, #b8090f)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Bot size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>OZECU Asistan</div>
              <div style={{ fontSize: 12, color: "#22C55E", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: "#22C55E" }} />
                Çevrimiçi
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{
                marginLeft: "auto",
                background: "transparent",
                border: "none",
                color: "#888",
                cursor: "pointer",
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 4,
              }}
            >
              <X size={18} />
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: 20,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "flex-start",
                  flexDirection: m.role === "user" ? "row-reverse" : "row",
                }}
              >
                {m.role === "bot" && (
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      background: "#e8161e",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Bot size={14} color="#fff" />
                  </div>
                )}
                <div
                  style={{
                    maxWidth: "80%",
                    padding: "10px 14px",
                    borderRadius: 12,
                    fontSize: 14,
                    lineHeight: 1.6,
                    whiteSpace: "pre-wrap",
                    background: m.role === "bot" ? "#222" : "#e8161e",
                    color: m.role === "bot" ? "#ccc" : "#fff",
                    border: m.role === "bot" ? "1px solid #2a2a2a" : "none",
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {typing && (
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    background: "#e8161e",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Bot size={14} color="#fff" />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "10px 14px", background: "#222", border: "1px solid #2a2a2a", borderRadius: 12 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#888", animation: "typingBounce 1.2s ease-in-out infinite" }} />
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#888", animation: "typingBounce 1.2s ease-in-out 0.2s infinite" }} />
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#888", animation: "typingBounce 1.2s ease-in-out 0.4s infinite" }} />
                </div>
              </div>
            )}
            <div ref={messagesEnd} />
          </div>

          <div style={{ borderTop: "1px solid #242424", padding: "14px 16px", display: "flex", gap: 8 }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Sorunuzu yazın..."
              rows={1}
              style={{
                flex: 1,
                background: "#111",
                border: "1.5px solid #242424",
                borderRadius: 8,
                padding: "10px 14px",
                fontSize: 14,
                color: "#fff",
                fontFamily: "Inter, sans-serif",
                resize: "none",
                outline: "none",
                maxHeight: 80,
                minHeight: 40,
              }}
            />
            <button
              onClick={send}
              disabled={!input.trim()}
              style={{
                width: 40,
                height: 40,
                background: "#e8161e",
                border: "none",
                borderRadius: 8,
                color: "#fff",
                cursor: input.trim() ? "pointer" : "not-allowed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                alignSelf: "flex-end",
                opacity: input.trim() ? 1 : 0.5,
              }}
            >
              <Send size={16} color="#fff" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
