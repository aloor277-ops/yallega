import { useState } from "react";

export function Annotation({ label, description }: { label: string; description: string; className?: string }) {
  void label; void description;
  return null;
}

export function AnnotationGroup({ items }: { items: { label: string; description: string }[]; className?: string }) {
  void items;
  return null;
}

const ALL_ANNOTATIONS = [
  { label: "[H1]", description: "Visibilidad del estado — el usuario siempre sabe qué está pasando" },
  { label: "[H2]", description: "Coincidencia con el mundo real — lenguaje natural, no técnico" },
  { label: "[H3]", description: "Control y libertad — siempre puede deshacer o volver" },
  { label: "[H4]", description: "Consistencia — todos los componentes iguales en toda la app" },
  { label: "[H5]", description: "Prevención de errores — el diseño evita errores antes de que ocurran" },
  { label: "[H6]", description: "Reconocimiento vs recuerdo — opciones visibles, no memorizadas" },
  { label: "[H7]", description: "Flexibilidad y eficiencia — GPS pre-llena dirección con 1 clic" },
  { label: "[H8]", description: "Diseño minimalista — solo información necesaria visible" },
  { label: "[H9]", description: "Recuperación de errores — mensajes específicos con instrucciones" },
  { label: "[H10]", description: "Ayuda y documentación — soporte accesible en todo momento" },
  { label: "[WCAG-P]", description: "Perceptibilidad — iconos con texto, contraste adecuado" },
  { label: "[WCAG-O]", description: "Operabilidad — navegable por teclado, foco visible" },
  { label: "[WCAG-C]", description: "Comprensibilidad — mensajes claros y lenguaje sencillo" },
  { label: "[WCAG-R]", description: "Robustez — estructura correcta para lectores de pantalla" },
];

export function AnnotationPanel() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 1000, fontFamily: "Inter, sans-serif" }}>
      {open && (
        <div style={{
          width: 320, maxHeight: "72vh", overflowY: "auto",
          background: "#FFF", border: "1.5px solid #1A1A1A", borderRadius: 12,
          marginBottom: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
        }}>
          <div style={{
            padding: "14px 18px", borderBottom: "1px solid #E8E8E8",
            display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, background: "#FFF",
          }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1A1A1A", textTransform: "uppercase", letterSpacing: 1 }}>
              Anotaciones del prototipo
            </span>
            <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#666" }}>✕</button>
          </div>
          <div style={{ padding: "12px 18px" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#666", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 10px" }}>Heurísticas de Nielsen</p>
            {ALL_ANNOTATIONS.filter(a => a.label.startsWith("[H")).map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 10, fontWeight: 700, background: "#F0F0F0", border: "1px solid #CCC", padding: "2px 6px", borderRadius: 4, whiteSpace: "nowrap", flexShrink: 0 }}>{a.label}</span>
                <span style={{ fontSize: 12, color: "#444", lineHeight: 1.5 }}>{a.description}</span>
              </div>
            ))}
            <div style={{ height: 1, background: "#E8E8E8", margin: "14px 0" }} />
            <p style={{ fontSize: 11, fontWeight: 700, color: "#666", textTransform: "uppercase", letterSpacing: 1, margin: "0 0 10px" }}>Principios WCAG 2.2</p>
            {ALL_ANNOTATIONS.filter(a => a.label.startsWith("[WCAG")).map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 10, fontWeight: 700, background: "#F0F0F0", border: "1px solid #CCC", padding: "2px 6px", borderRadius: 4, whiteSpace: "nowrap", flexShrink: 0 }}>{a.label}</span>
                <span style={{ fontSize: 12, color: "#444", lineHeight: 1.5 }}>{a.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} style={{
        display: "flex", alignItems: "center", gap: 8, height: 44, padding: "0 20px",
        background: open ? "#F0F0F0" : "#1A1A1A", color: open ? "#1A1A1A" : "#FFF",
        border: "2px solid #1A1A1A", borderRadius: 22, fontSize: 13, fontWeight: 700,
        cursor: "pointer", fontFamily: "Inter, sans-serif", boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
      }}>
        {open ? "✕ Cerrar" : "📋 Ver heurísticas"}
      </button>
    </div>
  );
}
