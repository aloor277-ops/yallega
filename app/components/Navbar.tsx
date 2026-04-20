import { useState } from "react";
import { Link, useLocation } from "react-router";
import { useApp } from "../context/AppContext";

type ActivePage = "inicio" | "restaurantes" | "seguir" | "ayuda";
type ModalMode = "login" | "register";

function getActivePageFromPath(pathname: string): ActivePage {
  if (pathname === "/" || pathname === "/frame1") return "inicio";
  if (pathname === "/frame2" || pathname === "/frame3") return "restaurantes";
  if (pathname === "/frame4" || pathname === "/frame5") return "restaurantes";
  return "inicio";
}

const F: React.CSSProperties = {
  width: "100%", height: 44, border: "1.5px solid #E5E7EB", borderRadius: 8,
  padding: "0 14px", fontSize: 14, color: "#1A1A1A", background: "#FFF",
  fontFamily: "Inter, sans-serif", boxSizing: "border-box" as const,
};
const FERR: React.CSSProperties = { ...F, borderColor: "#EF4444" };

function AuthModal({ mode, onClose }: { mode: ModalMode; onClose: () => void }) {
  const { login, register } = useApp();
  const [tab, setTab] = useState<ModalMode>(mode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [pass2, setPass2] = useState("");
  const [err, setErr] = useState("");
  const [nameErr, setNameErr] = useState(false);
  const [emailErr, setEmailErr] = useState(false);
  const [passErr, setPassErr] = useState(false);
  const [pass2Err, setPass2Err] = useState(false);

  const reset = () => { setErr(""); setNameErr(false); setEmailErr(false); setPassErr(false); setPass2Err(false); };

  const handleLogin = () => {
    reset();
    let ok = true;
    if (!email.trim()) { setEmailErr(true); ok = false; }
    if (!pass) { setPassErr(true); ok = false; }
    if (!ok) return;
    const success = login(email.trim(), pass);
    if (!success) setErr("Correo o contraseña incorrectos. Usa angel@gmail.com / 123456");
    else onClose();
  };

  const handleRegister = () => {
    reset();
    let ok = true;
    if (!name.trim()) { setNameErr(true); ok = false; }
    if (!email.includes("@")) { setEmailErr(true); ok = false; }
    if (pass.length < 6) { setPassErr(true); ok = false; }
    if (pass !== pass2) { setPass2Err(true); ok = false; }
    if (!ok) return;
    const success = register(name.trim(), email.trim(), pass);
    if (!success) setErr("Este correo ya está registrado.");
    else onClose();
  };

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ background: "#FFF", borderRadius: 16, width: 420, padding: "32px 36px", boxShadow: "0 20px 60px rgba(0,0,0,0.2)", fontFamily: "Inter, sans-serif" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: "#1A1A1A" }}>Ya<span style={{ color: "#FF6B2C" }}>Llega</span></span>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", background: "#F3F4F6", borderRadius: 10, padding: 4, marginBottom: 24 }}>
          {(["login", "register"] as ModalMode[]).map(t => (
            <button key={t} onClick={() => { setTab(t); reset(); }} style={{
              flex: 1, height: 38, borderRadius: 8, border: "none", cursor: "pointer",
              fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 600,
              background: tab === t ? "#FFF" : "transparent",
              color: tab === t ? "#FF6B2C" : "#6B7280",
              boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
              transition: "all .15s",
            }}>
              {t === "login" ? "Iniciar sesión" : "Registrarse"}
            </button>
          ))}
        </div>

        {tab === "login" ? (
          <div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Correo electrónico</label>
              <input value={email} onChange={e => { setEmail(e.target.value); setEmailErr(false); setErr(""); }}
                placeholder="tucorreo@gmail.com" style={emailErr ? FERR : F} />
            </div>
            <div style={{ marginBottom: 8 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Contraseña</label>
              <input type="password" value={pass} onChange={e => { setPass(e.target.value); setPassErr(false); setErr(""); }}
                placeholder="••••••••" style={passErr ? FERR : F} />
            </div>
            <p style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 20 }}>
              Prueba: <strong>angel@gmail.com</strong> / <strong>123456</strong>
            </p>
            {err && <p style={{ fontSize: 13, color: "#EF4444", marginBottom: 12, fontWeight: 600 }}>⚠ {err}</p>}
            <button onClick={handleLogin} style={{
              width: "100%", height: 48, background: "linear-gradient(135deg, #FF6B2C, #E04510)",
              color: "#FFF", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700,
              cursor: "pointer", fontFamily: "Inter, sans-serif", boxShadow: "0 4px 14px rgba(255,107,44,0.35)",
            }}>Entrar</button>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Nombre completo</label>
              <input value={name} onChange={e => { setName(e.target.value); setNameErr(false); }}
                placeholder="Ej: Ana Torres" style={nameErr ? FERR : F} />
              {nameErr && <p style={{ fontSize: 12, color: "#EF4444", marginTop: 4 }}>Ingresa tu nombre</p>}
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Correo electrónico</label>
              <input value={email} onChange={e => { setEmail(e.target.value); setEmailErr(false); }}
                placeholder="tucorreo@gmail.com" style={emailErr ? FERR : F} />
              {emailErr && <p style={{ fontSize: 12, color: "#EF4444", marginTop: 4 }}>Ingresa un correo válido</p>}
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Contraseña <span style={{ color: "#9CA3AF", fontWeight: 400 }}>(mín. 6 caracteres)</span></label>
              <input type="password" value={pass} onChange={e => { setPass(e.target.value); setPassErr(false); }}
                placeholder="••••••••" style={passErr ? FERR : F} />
              {passErr && <p style={{ fontSize: 12, color: "#EF4444", marginTop: 4 }}>Mínimo 6 caracteres</p>}
            </div>
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: "#374151" }}>Confirmar contraseña</label>
              <input type="password" value={pass2} onChange={e => { setPass2(e.target.value); setPass2Err(false); }}
                placeholder="••••••••" style={pass2Err ? FERR : F} />
              {pass2Err && <p style={{ fontSize: 12, color: "#EF4444", marginTop: 4 }}>Las contraseñas no coinciden</p>}
            </div>
            {err && <p style={{ fontSize: 13, color: "#EF4444", marginBottom: 12, fontWeight: 600 }}>⚠ {err}</p>}
            <button onClick={handleRegister} style={{
              width: "100%", height: 48, background: "linear-gradient(135deg, #FF6B2C, #E04510)",
              color: "#FFF", border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700,
              cursor: "pointer", fontFamily: "Inter, sans-serif", boxShadow: "0 4px 14px rgba(255,107,44,0.35)",
            }}>Crear cuenta</button>
          </div>
        )}

        <button onClick={onClose} style={{ display: "block", width: "100%", marginTop: 14, height: 40, background: "transparent", border: "1.5px solid #E5E7EB", borderRadius: 10, fontSize: 14, color: "#6B7280", cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

function HelpModal({ onClose }: { onClose: () => void }) {
  const FAQS = [
    { q: "¿Cómo realizo un pedido?", a: "Selecciona tu restaurante → elige tus productos → ve al checkout → confirma tu dirección y pago." },
    { q: "¿Cuánto tarda la entrega?", a: "El tiempo estimado se muestra en cada restaurante. Promedio: 20–40 minutos." },
    { q: "¿Puedo cambiar mi dirección?", a: "Sí, puedes modificarla en la pantalla de checkout antes de confirmar." },
    { q: "¿Qué métodos de pago aceptan?", a: "Tarjeta de crédito/débito, efectivo y transferencia bancaria." },
    { q: "¿Cómo cancelo un pedido?", a: "Puedes cancelar dentro de los 2 minutos posteriores a la confirmación desde 'Mis pedidos'." },
  ];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Centro de ayuda"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ background: "#FFF", borderRadius: 16, width: 500, maxHeight: "80vh", overflow: "auto", padding: "32px 36px", boxShadow: "0 20px 60px rgba(0,0,0,0.2)", fontFamily: "Inter, sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#1A1A1A" }}>🙋 Centro de ayuda</h2>
          <button onClick={onClose} aria-label="Cerrar ayuda" style={{ width: 36, height: 36, borderRadius: "50%", border: "1.5px solid #E5E7EB", background: "#F9FAFB", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
        </div>
        <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 24, lineHeight: 1.5 }}>Encuentra respuestas a las preguntas más frecuentes sobre YaLlega.</p>
        {FAQS.map((item, i) => (
          <details key={i} style={{ marginBottom: 12, background: "#FBF9F7", border: "1px solid #F0EBE5", borderRadius: 8, padding: "0 16px" }}>
            <summary style={{ padding: "14px 0", fontSize: 14, fontWeight: 600, color: "#1A1A1A", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              {item.q} <span style={{ color: "#FF6B2C", fontSize: 18 }}>+</span>
            </summary>
            <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6, paddingBottom: 14, margin: 0 }}>{item.a}</p>
          </details>
        ))}
        <div style={{ marginTop: 20, padding: "16px", background: "#FFF5F0", borderRadius: 10, border: "1px solid #FFD0B5" }}>
          <p style={{ margin: 0, fontSize: 13, color: "#1A1A1A", fontWeight: 600 }}>¿Necesitas más ayuda?</p>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "#6B7280" }}>Escríbenos a <strong>soporte@yallega.ec</strong> o llama al <strong>1800-YALLEGA</strong>.</p>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const location = useLocation();
  const active = getActivePageFromPath(location.pathname);
  const { user, logout, cart } = useApp();
  const [modal, setModal] = useState<ModalMode | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const navLinks: { key: ActivePage; label: string; to: string }[] = [
    { key: "inicio", label: "Inicio", to: "/" },
    { key: "restaurantes", label: "Restaurantes", to: "/frame2" },
    { key: "seguir", label: "Seguir pedido", to: "/frame5" },
    { key: "ayuda", label: "Ayuda", to: "/" },
  ];

  return (
    <>
      {/* WCAG 2.2 — Operabilidad: saltar al contenido principal */}
      <a href="#main-content" className="skip-to-content">Saltar al contenido principal</a>

      {modal && <AuthModal mode={modal} onClose={() => setModal(null)} />}
      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}

      <nav
        role="navigation"
        aria-label="Navegación principal"
        style={{
          height: 64,
          background: "#FFFFFF",
          borderBottom: "1px solid #F0EBE5",
          fontFamily: "Inter, Helvetica Neue, sans-serif",
          boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
        }}
        className="flex items-center px-10 justify-between fixed top-0 left-0 right-0 z-50"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 no-underline" style={{ textDecoration: "none" }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #FF6B2C, #E04510)", borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
            🛵
          </div>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#1A1A1A", letterSpacing: -0.5 }}>
            Ya<span style={{ color: "#FF6B2C" }}>Llega</span>
          </span>
        </Link>

        {/* Center nav links */}
        <div className="flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = active === link.key;
            const sharedStyle = {
              fontSize: 14,
              color: isActive ? "#FF6B2C" : "#6B7280",
              textDecoration: "none",
              fontWeight: isActive ? 700 : 500,
              borderBottom: isActive ? "2px solid #FF6B2C" : "2px solid transparent",
              paddingBottom: 2,
              transition: "color .15s",
            };
            if (link.key === "ayuda") {
              return (
                <button
                  key={link.key}
                  onClick={() => setHelpOpen(true)}
                  aria-label="Abrir centro de ayuda"
                  style={{ ...sharedStyle, background: "transparent", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif" }}
                >
                  {link.label}
                </button>
              );
            }
            return (
              <Link key={link.key} to={link.to} style={sharedStyle}>
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* H1 — Visibilidad del estado: badge de carrito */}
        {cartCount > 0 && (
          <Link
            to="/frame3"
            aria-label={`Ver carrito, ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'}`}
            style={{
              position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
              width: 40, height: 40, borderRadius: 10, background: "#FFF5F0",
              border: "1.5px solid #FFD0B5", textDecoration: "none", fontSize: 18,
              marginRight: 4, flexShrink: 0,
            }}
          >
            🛒
            <span
              aria-hidden="true"
              style={{
                position: "absolute", top: -6, right: -6,
                background: "#FF6B2C", color: "#FFF",
                fontSize: 11, fontWeight: 800, minWidth: 20, height: 20,
                borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                padding: "0 4px", boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
              }}
            >
              {cartCount}
            </span>
          </Link>
        )}

        {/* Auth area */}
        <div className="flex items-center gap-3" style={{ position: "relative" }}>
          {user ? (
            <>
              <button
                onClick={() => setMenuOpen(o => !o)}
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  height: 40, padding: "0 14px", border: "1.5px solid #F0EBE5",
                  borderRadius: 20, background: "#FFF", cursor: "pointer",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: "linear-gradient(135deg, #FF6B2C, #E04510)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#FFF", fontSize: 11, fontWeight: 800,
                }}>
                  {user.avatar}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{user.name.split(" ")[0]}</span>
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>▼</span>
              </button>

              {menuOpen && (
                <div
                  style={{
                    position: "absolute", top: 48, right: 0, background: "#FFF",
                    border: "1px solid #F0EBE5", borderRadius: 12,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)", width: 220, zIndex: 100,
                    overflow: "hidden",
                  }}
                  onMouseLeave={() => setMenuOpen(false)}
                >
                  <div style={{ padding: "16px 18px", borderBottom: "1px solid #F3F4F6" }}>
                    <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1A1A1A" }}>{user.name}</p>
                    <p style={{ margin: 0, fontSize: 12, color: "#9CA3AF" }}>{user.email}</p>
                  </div>
                  {[
                    { icon: "📦", label: "Mis pedidos" },
                    { icon: "📍", label: "Mis direcciones" },
                    { icon: "💳", label: "Métodos de pago" },
                    { icon: "⚙️", label: "Configuración" },
                  ].map(item => (
                    <button key={item.label} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      width: "100%", padding: "11px 18px", border: "none",
                      background: "transparent", cursor: "pointer", textAlign: "left",
                      fontFamily: "Inter, sans-serif", fontSize: 14, color: "#374151",
                    }}
                      onMouseEnter={e => (e.currentTarget.style.background = "#FFF5F0")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      <span>{item.icon}</span> {item.label}
                    </button>
                  ))}
                  <div style={{ borderTop: "1px solid #F3F4F6" }}>
                    <button onClick={() => { logout(); setMenuOpen(false); }} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      width: "100%", padding: "11px 18px", border: "none",
                      background: "transparent", cursor: "pointer", textAlign: "left",
                      fontFamily: "Inter, sans-serif", fontSize: 14, color: "#EF4444", fontWeight: 600,
                    }}
                      onMouseEnter={e => (e.currentTarget.style.background = "#FFF5F5")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      <span>🚪</span> Cerrar sesión
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <button onClick={() => setModal("login")} style={{
                height: 36, padding: "0 16px", border: "1.5px solid #E5E7EB",
                borderRadius: 8, background: "transparent", color: "#374151",
                fontSize: 14, fontWeight: 500, cursor: "pointer",
                fontFamily: "Inter, Helvetica Neue, sans-serif",
              }}>
                Iniciar sesión
              </button>
              <button onClick={() => setModal("register")} style={{
                height: 36, padding: "0 16px", border: "none", borderRadius: 8,
                background: "linear-gradient(135deg, #FF6B2C, #E04510)",
                color: "#FFFFFF", fontSize: 14, fontWeight: 600, cursor: "pointer",
                fontFamily: "Inter, Helvetica Neue, sans-serif",
                boxShadow: "0 2px 8px rgba(255,107,44,0.35)",
              }}>
                Registrarse
              </button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
