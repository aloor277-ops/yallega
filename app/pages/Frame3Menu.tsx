import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";

const MENU = [
  { id:"p1", name:"Pollo a la Brasa (1/4)", desc:"Con papas fritas y ensalada fresca", price:8.50, section:"Populares", emoji:"🍗" },
  { id:"p2", name:"Combo Familiar",          desc:"Pollo entero, papas, ensalada, gaseosa 1.5L", price:24.00, section:"Populares", emoji:"🍗" },
  { id:"p3", name:"Alitas BBQ (10 und)",     desc:"Con salsa BBQ casera y vegetales", price:7.00, section:"Populares", emoji:"🍗" },
  { id:"b1", name:"Jugo de mora",            desc:"Natural sin azúcar añadida, 500ml", price:2.50, section:"Bebidas", emoji:"🧃" },
  { id:"b2", name:"Gaseosa 500ml",           desc:"Cola, Sprite o Fanta a elección", price:1.50, section:"Bebidas", emoji:"🥤" },
];
const SECTIONS = ["Populares","Entradas","Platos fuertes","Bebidas","Postres"];

export default function Frame3Menu() {
  const navigate = useNavigate();
  const { cart, addItem, removeItem, clearCart, cartSubtotal, cartTotal } = useApp();
  const [activeSection, setActiveSection] = useState("Populares");
  const [confirmingClear, setConfirmingClear] = useState(false);

  const getQty = (id: string) => cart.find(i => i.id === id)?.qty ?? 0;
  const visibleItems = MENU.filter(i => i.section === activeSection);

  return (
    <div style={{ minHeight:"100vh", background:"#FBF9F7", fontFamily:"Inter, Helvetica Neue, sans-serif" }}>
      <Navbar />
      <div style={{ paddingTop:64 }}>

        {/* Breadcrumb */}
        <div style={{ padding:"10px 40px", display:"flex", gap:6, alignItems:"center", borderBottom:"1px solid #E8E8E8", background:"#FFF" }}>
          <Link to="/" style={{ fontSize:13, color:"#888", textDecoration:"none" }}>Inicio</Link>
          <span style={{ fontSize:13, color:"#CCC" }}>›</span>
          <Link to="/frame2" style={{ fontSize:13, color:"#888", textDecoration:"none" }}>Restaurantes</Link>
          <span style={{ fontSize:13, color:"#CCC" }}>›</span>
          <span style={{ fontSize:13, color:"#1A1A1A", fontWeight:600 }}>La Brasa Dorada</span>
        </div>

        {/* Restaurant bar */}
        <div style={{ background:"#FFF", borderBottom:"1px solid #E8E8E8", padding:"0 40px", height:76, display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ width:52, height:52, borderRadius:8, background:"linear-gradient(135deg, #FF8C42, #FF4F00)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>🍗</div>
          <div>
            <p style={{ margin:0, fontSize:18, fontWeight:700, color:"#1A1A1A" }}>La Brasa Dorada</p>
            <p style={{ margin:0, fontSize:13, color:"#888" }}>Pollo · ★4.8 · 25 min · $12 mín</p>
          </div>
          <span style={{ marginLeft:12, background:"#10B981", color:"#FFF", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:4 }}>ABIERTO</span>
        </div>

        {/* Three column */}
        <div style={{ display:"flex", padding:"28px 40px", gap:24, alignItems:"flex-start" }}>

          {/* Left: sections */}
          <nav aria-label="Secciones del menú" style={{ width:172, flexShrink:0, background:"#FFF", border:"1px solid #E8E8E8", borderRadius:12, padding:"16px 0", boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
            <p style={{ fontSize:11, fontWeight:700, color:"#AAA", textTransform:"uppercase", letterSpacing:1.2, margin:"0 0 12px", padding:"0 18px" }}>Menú</p>
            {SECTIONS.map(s => (
              <button key={s} onClick={() => setActiveSection(s)}
                aria-pressed={activeSection===s}
                style={{
                  display:"block", width:"100%", textAlign:"left",
                  padding:"9px 18px", fontSize:14, fontWeight:activeSection===s?700:400,
                  color:activeSection===s?"#FF6B2C":"#6B7280",
                  borderLeft:activeSection===s?"3px solid #FF6B2C":"3px solid transparent",
                  borderTop:"none", borderRight:"none", borderBottom:"none",
                  background:activeSection===s?"#FFF5F0":"transparent",
                  cursor:"pointer", transition:"all .1s", fontFamily:"Inter, sans-serif",
                }}>
                {s === "Populares" ? "⭐ " : ""}{s}
              </button>
            ))}
          </nav>

          {/* Center: items */}
          <main aria-label="Ítems del menú" style={{ flex:1 }}>
            <h2 style={{ fontSize:17, fontWeight:700, color:"#1A1A1A", margin:"0 0 16px", paddingBottom:10, borderBottom:"2px solid #FF6B2C" }}>
              {activeSection === "Populares" ? "⭐ " : ""}{activeSection}
            </h2>
            {visibleItems.length === 0 ? (
              <div style={{ textAlign:"center", padding:"48px 0", color:"#AAA", fontSize:14, border:"1.5px dashed #DDD", borderRadius:10 }}>
                Sección en construcción — agrega ítems aquí
              </div>
            ) : visibleItems.map(item => {
              const qty = getQty(item.id);
              return (
                <div key={item.id} style={{
                  display:"flex", alignItems:"center", gap:16, padding:16,
                  background:"#FFF", border:"1px solid #E8E8E8", borderRadius:10,
                  marginBottom:12, boxShadow:"0 1px 4px rgba(0,0,0,0.04)",
                }}>
                  <div role="img" aria-label={item.name} style={{ width:70, height:70, borderRadius:10, background:item.section==="Bebidas"?"linear-gradient(135deg, #43B89C, #2196F3)":"linear-gradient(135deg, #FF8C42, #FF4F00)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0, boxShadow:"0 3px 10px rgba(0,0,0,0.15)" }}>
                    <span aria-hidden="true">{item.emoji}</span>
                  </div>
                  <div style={{ flex:1 }}>
                    <p style={{ margin:"0 0 3px", fontSize:14, fontWeight:700, color:"#1A1A1A" }}>{item.name}</p>
                    <p style={{ margin:"0 0 6px", fontSize:12, color:"#888", lineHeight:1.4 }}>{item.desc}</p>
                    <p style={{ margin:0, fontSize:15, fontWeight:700, color:"#1A1A1A" }}>${item.price.toFixed(2)}</p>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <button onClick={() => removeItem(item.id)} aria-label="Quitar uno"
                      style={{ width:30, height:30, borderRadius:6, border:"1.5px solid #CCC", background:"#FFF", fontSize:18, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter, sans-serif" }}>−</button>
                    <span style={{ fontSize:14, fontWeight:700, minWidth:20, textAlign:"center" }}>{qty}</span>
                    <button onClick={() => addItem({ id:item.id, name:item.name, price:item.price })} aria-label="Agregar uno"
                      style={{ width:30, height:30, borderRadius:6, border:"none", background:"linear-gradient(135deg, #FF6B2C, #E04510)", color:"#FFF", fontSize:18, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter, sans-serif", boxShadow:"0 2px 6px rgba(255,107,44,0.35)" }}>+</button>
                  </div>
                </div>
              );
            })}
          </main>

          {/* Right: cart */}
          <aside
            aria-label="Tu pedido"
            aria-live="polite"
            aria-atomic="false"
            style={{ width:280, flexShrink:0, background:"#FFF", border:"1px solid #E8E8E8", borderRadius:12, padding:22, boxShadow:"0 2px 8px rgba(0,0,0,0.05)", position:"sticky", top:80 }}>
            <p style={{ fontSize:12, fontWeight:700, color:"#999", textTransform:"uppercase", letterSpacing:1, margin:"0 0 16px", paddingBottom:12, borderBottom:"1px solid #EBEBEB" }}>Tu pedido</p>

            {cart.length === 0 ? (
              <div style={{ border:"1.5px dashed #DDD", borderRadius:8, padding:"24px 12px", textAlign:"center", color:"#AAA", fontSize:13 }}>
                Agrega algo rico<br/>para comenzar 🍽
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} style={{ display:"flex", justifyContent:"space-between", fontSize:13, padding:"7px 0", borderBottom:"1px solid #F0F0F0" }}>
                    <span style={{ color:"#444" }}>{item.qty}x {item.name}</span>
                    <span style={{ fontWeight:600 }}>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
                <div style={{ marginTop:12 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#888", padding:"4px 0" }}><span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span></div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#888", padding:"4px 0" }}><span>Envío</span><span>$1.50</span></div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:15, fontWeight:700, color:"#1A1A1A", borderTop:"2px solid #1A1A1A", marginTop:8, paddingTop:10 }}>
                    <span>Total</span><span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              <button onClick={() => navigate("/frame4")} style={{
                  width:"100%", height:52, marginTop:16, borderRadius:8,
                  background:"linear-gradient(135deg, #FF6B2C, #E04510)", color:"#FFF", border:"none",
                  fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter, sans-serif",
                  boxShadow:"0 4px 14px rgba(255,107,44,0.4)",
                }}>
                  Ir a pagar  →  ${cartTotal.toFixed(2)}
                </button>

                {/* H3 — Control y libertad: confirmar antes de vaciar */}
                {confirmingClear ? (
                  <div role="alertdialog" aria-modal="true" aria-label="Confirmar vaciado de carrito"
                    style={{ marginTop:8, padding:"14px 12px", background:"#FFF5F5", border:"1.5px solid #FFCDD2", borderRadius:8 }}>
                    <p style={{ fontSize:13, fontWeight:600, color:"#1A1A1A", margin:"0 0 10px", textAlign:"center" }}>¿Vaciar carrito?</p>
                    <p style={{ fontSize:12, color:"#666", margin:"0 0 12px", textAlign:"center" }}>Se eliminarán todos los productos.</p>
                    <div style={{ display:"flex", gap:8 }}>
                      <button onClick={() => setConfirmingClear(false)}
                        style={{ flex:1, height:36, borderRadius:8, border:"1.5px solid #CCC", background:"#FFF", fontSize:13, fontWeight:600, color:"#374151", cursor:"pointer", fontFamily:"Inter, sans-serif" }}>
                        Cancelar
                      </button>
                      <button onClick={() => { clearCart(); setConfirmingClear(false); }}
                        style={{ flex:1, height:36, borderRadius:8, border:"none", background:"#EF4444", color:"#FFF", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"Inter, sans-serif" }}>
                        Sí, vaciar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setConfirmingClear(true)} style={{
                    width:"100%", height:38, marginTop:8, borderRadius:8,
                    background:"transparent", border:"1.5px solid #CCC",
                    fontSize:13, fontWeight:600, color:"#666", cursor:"pointer", fontFamily:"Inter, sans-serif",
                  }}>✕ Vaciar carrito</button>
                )}
              </>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
