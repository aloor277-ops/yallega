import { useState } from "react";
import { useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";

type GPS = "idle" | "loading" | "success" | "error";

export default function Frame1Location() {
  const navigate = useNavigate();
  const { setAddress } = useApp();
  const [input, setInput] = useState("");
  const [gps, setGps] = useState<GPS>("idle");
  const [inputError, setInputError] = useState(false);

  const handleGPS = () => {
    setGps("loading");
    setTimeout(() => {
      setAddress("Av. Amazonas N32-65, Quito");
      setGps("success");
      setTimeout(() => navigate("/frame2"), 1200);
    }, 1600);
  };

  const handleConfirm = () => {
    if (!input.trim()) { setInputError(true); return; }
    setInputError(false);
    setAddress(input.trim());
    navigate("/frame2");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#FBF9F7", fontFamily: "Inter, Helvetica Neue, sans-serif" }}>
      <Navbar />
      <main id="main-content" style={{ paddingTop: 64 }}>

        {/* ── HERO ── */}
        <section style={{ background: "linear-gradient(135deg, #1A1A1A 0%, #2D1810 55%, #3D2010 100%)", padding: "0 80px", minHeight: 460, display: "flex", alignItems: "center", gap: 60 }}>
          
          {/* Left */}
          <div style={{ maxWidth: 520, flex: "0 0 auto" }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: 1.5, textTransform: "uppercase", margin: "0 0 12px" }}>
              🛵 Delivery en Quito
            </p>
            <h1 style={{ fontSize: 48, fontWeight: 800, color: "#FFFFFF", margin: "0 0 16px", lineHeight: 1.1, letterSpacing: -1.5 }}>
              Tu comida favorita,<br/><span style={{ color: "#FF6B2C" }}>donde estés</span>
            </h1>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.65)", margin: "0 0 36px", lineHeight: 1.7 }}>
              Detectamos tu ubicación para mostrarte<br/>restaurantes abiertos cerca de ti.
            </p>

            {/* GPS button */}
            {gps === "success" ? (
              <div style={{ width: 480, padding: "14px 18px", background: "rgba(16,185,129,0.12)", border: "2px solid #10B981", borderRadius: 10, display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#10B981", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 18, color: "#FFF" }}>✓</span>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#FFF" }}>Ubicación detectada</p>
                  <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.65)" }}>Av. Amazonas N32-65, Quito</p>
                </div>
              </div>
            ) : (
              <button
                onClick={handleGPS}
                disabled={gps === "loading"}
                style={{
                  width: 480, height: 56, borderRadius: 10, border: "none",
                  background: gps === "loading" ? "#E85A1E" : "linear-gradient(135deg, #FF6B2C, #E04510)",
                  color: "#FFF",
                  fontSize: 15, fontWeight: 700, cursor: gps === "loading" ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  fontFamily: "Inter, sans-serif", marginBottom: 8, transition: "opacity .2s",
                  boxShadow: "0 4px 20px rgba(255,107,44,0.45)",
                }}
              >
                {gps === "loading" ? (
                  <>
                    <span style={{ width: 18, height: 18, border: "2.5px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", display: "inline-block", animation: "spin .8s linear infinite" }} />
                    Detectando ubicación...
                  </>
                ) : "📍  Detectar mi ubicación automáticamente"}
              </button>
            )}
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", margin: "0 0 24px" }}>
              Usamos la ubicación de tu navegador. No almacenamos tus datos.
            </p>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, width: 480, margin: "0 0 20px" }}>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.15)" }} />
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap" }}>— o ingresa tu dirección —</span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.15)" }} />
            </div>

            {/* Manual input */}
            <div style={{ width: 480 }}>
              <label htmlFor="dir-input" style={{ display: "block", fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginBottom: 6 }}>
                Tu dirección <span aria-hidden="true" style={{ color: "#FF6B2C" }}>*</span>
              </label>
              <input
                id="dir-input"
                aria-required="true"
                aria-describedby={inputError ? "dir-error" : undefined}
                value={input}
                onChange={e => { setInput(e.target.value); setInputError(false); }}
                placeholder="Ej: Av. Amazonas N32-65, Quito"
                style={{
                  width: "100%", height: 46, border: `1.5px solid ${inputError ? "#FF6B2C" : "rgba(255,255,255,0.2)"}`,
                  borderRadius: 8, padding: "0 14px", fontSize: 14, color: "#1A1A1A",
                  background: "#FFF", fontFamily: "Inter, sans-serif",
                  boxSizing: "border-box",
                }}
              />
              {inputError && (
                <p role="alert" aria-live="assertive" style={{ fontSize: 12, color: "#FF6B2C", marginTop: 5, fontWeight: 600 }}>
                  ⚠ Ingresa una dirección válida para continuar
                </p>
              )}
              <button
                onClick={handleConfirm}
                style={{
                  width: "100%", height: 46, marginTop: 10, borderRadius: 8,
                  border: "1.5px solid rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)",
                  fontSize: 14, fontWeight: 600, color: "#FFF", cursor: "pointer",
                  fontFamily: "Inter, sans-serif", backdropFilter: "blur(4px)",
                }}
              >
                Confirmar dirección →
              </button>
            </div>
          </div>

          {/* Right: food grid illustration */}
          <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, width: 360 }}>
              {[
                { emoji: "🍗", label: "Pollo", grad: "linear-gradient(135deg, #FF8C42, #FF4F00)" },
                { emoji: "🍔", label: "Burguer", grad: "linear-gradient(135deg, #D4A574, #8B4513)" },
                { emoji: "🍣", label: "Sushi", grad: "linear-gradient(135deg, #667EEA, #764BA2)" },
                { emoji: "🥗", label: "Saludable", grad: "linear-gradient(135deg, #56AB2F, #A8E063)" },
                { emoji: "🍰", label: "Postres", grad: "linear-gradient(135deg, #f093fb, #f5576c)" },
                { emoji: "🍕", label: "Pizza", grad: "linear-gradient(135deg, #FEC75A, #FF6B2C)" },
              ].map(cat => (
                <div key={cat.label} style={{ borderRadius: 14, background: cat.grad, height: 100, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, boxShadow: "0 4px 16px rgba(0,0,0,0.25)", cursor: "pointer" }}>
                  <span aria-hidden="true" style={{ fontSize: 32 }}>{cat.emoji}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#FFF", textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}>{cat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STATS BAR ── */}
        <section style={{ background: "#FFF", borderBottom: "1px solid #F0EBE5", padding: "18px 80px", display: "flex", gap: 40 }}>
          {[["🍽", "150+", "Restaurantes"], ["⚡", "25 min", "Entrega promedio"], ["⭐", "4.8", "Calificación"], ["📦", "50K+", "Pedidos completados"]].map(([icon, val, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 24 }}>{icon}</span>
              <div>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#1A1A1A" }}>{val}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#9CA3AF" }}>{label}</p>
              </div>
            </div>
          ))}
        </section>
      </main>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
