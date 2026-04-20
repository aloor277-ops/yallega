import { useState } from "react";
import { Link } from "react-router";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";

const TRACK = [
  { label:"Recibido",   time:"14:32", state:"done"   },
  { label:"Preparando", time:"14:35", state:"active"  },
  { label:"En camino",  time:"Est. 15:00", state:"pending" },
  { label:"Entregado",  time:"Est. 15:20", state:"pending" },
];

function StepIndicator() {
  const steps = ["Dirección","Pago","Confirmación"];
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"20px 0", borderBottom:"1px solid #F0EBE5", background:"#FFF", gap:0 }}>
      {steps.map((s,i) => (
        <div key={s} style={{ display:"flex", alignItems:"center" }}>
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5, minWidth:110 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14, background:"#10B981", color:"#FFF", border:"2px solid #10B981", boxShadow:i===2?"0 2px 10px rgba(16,185,129,0.4)":"none" }}>✓</div>
            <span style={{ fontSize:12, fontWeight:i===2?700:400, color:i===2?"#10B981":"#9CA3AF" }}>{s}</span>
          </div>
          {i < 2 && <div style={{ width:80, height:2, background:"#10B981", marginBottom:18 }} />}
        </div>
      ))}
    </div>
  );
}

export default function Frame5Confirmation() {
  const { address, cart, cartTotal } = useApp();
  const [notif, setNotif] = useState(true);
  const now = new Date();
  now.setMinutes(now.getMinutes() + 35);
  const eta = `${now.getHours()}:${String(now.getMinutes()).padStart(2,"0")}`;

  return (
    <div style={{ minHeight:"100vh", background:"#FBF9F7", fontFamily:"Inter, Helvetica Neue, sans-serif" }}>
      <Navbar />
      <div style={{ paddingTop:64 }}>
        <StepIndicator />

        <div style={{ maxWidth:560, margin:"0 auto", padding:"56px 24px", textAlign:"center" }}>

          {/* Success icon */}
          <div role="img" aria-label="Pedido confirmado exitosamente" style={{ width:88, height:88, borderRadius:"50%", background:"linear-gradient(135deg, #10B981, #059669)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", fontSize:40, fontWeight:700, color:"#FFF", boxShadow:"0 6px 24px rgba(16,185,129,0.4)" }}>✓</div>

          <h2 style={{ fontSize:28, fontWeight:700, color:"#1A1A1A", margin:"0 0 8px" }}>¡Pedido realizado!</h2>
          <p style={{ fontSize:14, color:"#999", margin:"0 0 28px" }}>Pedido <strong style={{ color:"#1A1A1A" }}>#YL-20481</strong></p>

          {/* ETA card */}
          <div style={{ background:"linear-gradient(135deg, #FFF5F0, #FFF8F5)", border:"1.5px solid #FFD0B5", borderRadius:12, padding:"18px 22px", textAlign:"left", marginBottom:24 }}>
            <p style={{ fontSize:15, fontWeight:700, margin:"0 0 4px", color:"#1A1A1A" }}>⏱ Tiempo estimado: <span style={{ color:"#FF6B2C" }}>35 minutos</span></p>
            <p style={{ fontSize:13, color:"#9CA3AF", margin:0 }}>Llegada aproximada: {eta}</p>
            {address && <p style={{ fontSize:13, color:"#9CA3AF", margin:"8px 0 0" }}>📍 {address}</p>}
          </div>

          {/* Progress tracker */}
          <section aria-label="Estado del pedido">
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"center", marginBottom:24 }}>
            {TRACK.map((t,i) => (
              <div key={t.label} style={{ display:"flex", alignItems:"center" }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, minWidth:100 }}>
                  <div
                    role="img"
                    aria-label={`${t.label}: ${t.state==="done"?"completado":t.state==="active"?"en progreso":"pendiente"}`}
                    style={{
                    width:20, height:20, borderRadius:"50%",
                    background:t.state==="done"?"#10B981":t.state==="active"?"#FF6B2C":"#FFF",
                    border:`2px solid ${t.state==="pending"?"#D1D5DB":t.state==="done"?"#10B981":"#FF6B2C"}`,
                    flexShrink:0,
                    boxShadow:t.state==="active"?"0 0 0 4px rgba(255,107,44,0.2)":"none",
                  }} />
                  <span aria-current={t.state==="active"?"step":undefined} style={{ fontSize:11, color:t.state==="pending"?"#9CA3AF":t.state==="active"?"#FF6B2C":"#10B981", fontWeight:t.state==="active"?700:400, textAlign:"center", lineHeight:1.4 }}>
                    {t.label}<br/>{t.time}
                  </span>
                </div>
                {i < 3 && <div style={{ width:60, height:2, background:t.state==="done"?"#10B981":"#E5E7EB", marginBottom:28, flexShrink:0 }} />}
              </div>
            ))}
          </div>
          </section>

          {/* Order summary */}
          {cart.length > 0 && (
            <div style={{ background:"#FFF", border:"1px solid #E8E8E8", borderRadius:12, padding:"16px 20px", textAlign:"left", marginBottom:20 }}>
              <p style={{ fontSize:12, fontWeight:700, color:"#AAA", textTransform:"uppercase", letterSpacing:1, margin:"0 0 12px" }}>Tu pedido</p>
              {cart.map(i => (
                <div key={i.id} style={{ display:"flex", justifyContent:"space-between", fontSize:13, padding:"4px 0", color:"#555" }}>
                  <span>{i.qty}x {i.name}</span>
                  <span style={{ fontWeight:600 }}>${(i.price*i.qty).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:15, fontWeight:700, borderTop:"2px solid #1A1A1A", marginTop:10, paddingTop:10 }}>
                <span>Total pagado</span><span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>
          )}

          <div style={{ background:"#FFF", border:"1px solid #F0EBE5", borderRadius:10, padding:"14px 18px", display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:28, textAlign:"left" }}>
            <span style={{ fontSize:13, color:"#374151" }}>🔔 Avisarme si cambia el tiempo de entrega</span>
            <button onClick={() => setNotif(!notif)} role="switch" aria-checked={notif} aria-label="Notificaciones de cambio en tiempo de entrega" style={{ width:36, height:20, borderRadius:10, background:notif?"#FF6B2C":"#D1D5DB", border:"none", cursor:"pointer", position:"relative", transition:"background .2s", flexShrink:0, boxShadow:notif?"0 2px 6px rgba(255,107,44,0.35)":"none" }}>
              <span style={{ display:"block", width:14, height:14, background:"#FFF", borderRadius:"50%", position:"absolute", top:3, left:notif?19:3, transition:"left .2s" }} />
            </button>
          </div>

          <Link to="/" style={{
            display:"block", padding:"13px 0",
            background:"linear-gradient(135deg, #FF6B2C, #E04510)",
            borderRadius:8,
            fontSize:14, fontWeight:600, color:"#FFF", textDecoration:"none",
            boxShadow:"0 4px 14px rgba(255,107,44,0.4)",
          }}>
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
