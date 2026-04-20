import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";

type Step = 1 | 2;
type PayMethod = "card" | "cash" | "transfer";

function StepIndicator({ current }: { current: Step }) {
  const steps = ["Dirección", "Pago", "Confirmación"];
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"20px 0", borderBottom:"1px solid #F0EBE5", background:"#FFF", gap:0 }}>
      {steps.map((s, i) => {
        const n = i + 1;
        const done = n < current;
        const active = n === current;
        return (
          <div key={s} style={{ display:"flex", alignItems:"center" }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:5, minWidth:110 }}>
              <div style={{
                width:36, height:36, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center",
                fontWeight:700, fontSize:14,
                background:done?"#10B981":active?"#FF6B2C":"#FFF",
                color:done||active?"#FFF":"#AAA",
                border:`2px solid ${done?"#10B981":active?"#FF6B2C":"#CCC"}`,
                boxShadow:active?"0 2px 10px rgba(255,107,44,0.35)":"none",
              }}>{done ? "✓" : n}</div>
              <span style={{ fontSize:12, fontWeight:active?700:400, color:active?"#FF6B2C":"#9CA3AF" }}>{s}</span>
            </div>
            {i < 2 && <div style={{ width:80, height:2, background:done?"#10B981":"#E5E7EB", marginBottom:18 }} />}
          </div>
        );
      })}
    </div>
  );
}

export default function Frame4Checkout() {
  const navigate = useNavigate();
  const { address, setAddress, cart, cartSubtotal, cartTotal } = useApp();
  const [step, setStep] = useState<Step>(1);
  const [street, setStreet] = useState(address);
  const [floor, setFloor] = useState("");
  const [ref, setRef] = useState("");
  const [streetErr, setStreetErr] = useState(false);
  const [payMethod, setPayMethod] = useState<PayMethod>("card");
  const [cardNum, setCardNum] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardNumErr, setCardNumErr] = useState(false);
  const [cardExpErr, setCardExpErr] = useState(false);
  const [cardCvvErr, setCardCvvErr] = useState(false);
  const [cardNameErr, setCardNameErr] = useState(false);
  const [saveCard, setSaveCard] = useState(false);
  const [gpsUsed, setGpsUsed] = useState(false);

  const fmtCard = (v: string) => v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const fmtExp  = (v: string) => { const d = v.replace(/\D/g,""); return d.length>2?d.slice(0,2)+"/"+d.slice(2,4):d; };

  const step1Next = () => {
    if (!street.trim()) { setStreetErr(true); return; }
    setStreetErr(false);
    setAddress(street.trim());
    setStep(2);
    window.scrollTo(0,0);
  };

  const step2Next = () => {
    if (payMethod === "card") {
      const numOk = cardNum.replace(/\s/g,"").length === 16;
      const expOk = /^\d{2}\/\d{2}$/.test(cardExp);
      const cvvOk = cardCvv.length === 3;
      const nameOk = cardName.trim().length > 0;
      setCardNumErr(!numOk); setCardExpErr(!expOk); setCardCvvErr(!cvvOk); setCardNameErr(!nameOk);
      if (!numOk||!expOk||!cvvOk||!nameOk) return;
    }
    navigate("/frame5");
  };

  const inp = (err: boolean): React.CSSProperties => ({
    width:"100%", height:44, border:`1.5px solid ${err?"#1A1A1A":"#CCC"}`,
    borderRadius:8, padding:"0 14px", fontSize:14, color:"#1A1A1A",
    background:"#FFF", fontFamily:"Inter, sans-serif", boxSizing:"border-box",
  });

  const OrderSummary = () => (
    <div style={{ background:"#FFF", border:"1px solid #E8E8E8", borderRadius:12, padding:22, boxShadow:"0 2px 8px rgba(0,0,0,0.04)" }}>
      <p style={{ fontSize:12, fontWeight:700, color:"#999", textTransform:"uppercase", letterSpacing:1, margin:"0 0 14px", paddingBottom:12, borderBottom:"1px solid #EBEBEB" }}>Resumen</p>
      {cart.length === 0
        ? <p style={{ fontSize:13, color:"#AAA" }}>Carrito vacío</p>
        : cart.map(i => (
          <div key={i.id} style={{ display:"flex", justifyContent:"space-between", fontSize:13, padding:"5px 0", borderBottom:"1px solid #F5F5F5" }}>
            <span style={{ color:"#555" }}>{i.qty}x {i.name}</span>
            <span style={{ fontWeight:600 }}>${(i.price*i.qty).toFixed(2)}</span>
          </div>
        ))
      }
      {cart.length > 0 && <>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#888", padding:"5px 0", marginTop:4 }}><span>Subtotal</span><span>${cartSubtotal.toFixed(2)}</span></div>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#888", padding:"5px 0" }}><span>Envío</span><span>$1.50</span></div>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:15, fontWeight:700, borderTop:"2px solid #1A1A1A", marginTop:8, paddingTop:10 }}><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
        <div style={{ marginTop:14, paddingTop:12, borderTop:"1px solid #EBEBEB" }}>
          <p style={{ fontSize:11, color:"#AAA", margin:"0 0 3px" }}>📍 Entrega en:</p>
          <p style={{ fontSize:13, fontWeight:600, color:"#1A1A1A", margin:0 }}>{address}</p>
        </div>
      </>}
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:"#FBF9F7", fontFamily:"Inter, Helvetica Neue, sans-serif" }}>
      <Navbar />
      <div style={{ paddingTop:64 }}>
        <StepIndicator current={step} />

        <div style={{ maxWidth:1100, margin:"0 auto", padding:"36px 40px", display:"flex", gap:48, alignItems:"flex-start" }}>

          {/* Left form */}
          <div style={{ flex:1 }}>

            {step === 1 && (
              <>
                <h2 style={{ fontSize:22, fontWeight:700, color:"#1A1A1A", margin:"0 0 24px" }}>¿A dónde enviamos tu pedido?</h2>

                {/* Map */}
                <div style={{ height:160, background:"linear-gradient(135deg, #E8F4FD 0%, #D1E8F7 100%)", borderRadius:12, border:"1px solid #BFDBEE", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:8, marginBottom:20, position:"relative", overflow:"hidden" }}>
                  <div style={{ position:"absolute", inset:0, background:"repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(0,0,0,0.03) 0px, transparent 1px, transparent 40px)" }} />
                  <span style={{ fontSize:36, zIndex:1 }}>📍</span>
                  <span style={{ fontSize:13, color:"#6B9FBF", fontWeight:600, zIndex:1 }}>Mapa interactivo — pin de entrega</span>
                </div>

                {/* GPS button */}
                <button
                  onClick={() => { setStreet("Av. Amazonas N32-65, Quito"); setGpsUsed(true); setStreetErr(false); }}
                  style={{
                    width:"100%", height:52, borderRadius:8, marginBottom:16,
                    border:"2px solid #1A1A1A",
                    background:gpsUsed?"#F5F5F5":"#1A1A1A",
                    color:gpsUsed?"#1A1A1A":"#FFF",
                    fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter, sans-serif",
                    display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  }}>
                  {gpsUsed ? `✓ Usando: ${street}` : "📍  Usar mi ubicación detectada"}
                </button>

                <div style={{ display:"flex", alignItems:"center", gap:12, margin:"0 0 18px" }}>
                  <div style={{ flex:1, height:1, background:"#CCC" }} />
                  <span style={{ fontSize:13, color:"#AAA", whiteSpace:"nowrap" }}>— o modifica manualmente —</span>
                  <div style={{ flex:1, height:1, background:"#CCC" }} />
                </div>

                <div style={{ marginBottom:14 }}>
                  <label style={{ display:"block", fontSize:13, fontWeight:600, marginBottom:6 }}>Calle principal <span style={{ color:"#c00" }}>*</span></label>
                  <input value={street} onChange={e=>{setStreet(e.target.value);setStreetErr(false);}} placeholder="Ej: Av. Amazonas N32-65" style={inp(streetErr)} />
                  {streetErr && <p role="alert" aria-live="assertive" style={{ fontSize:12, fontWeight:600, color:"#1A1A1A", marginTop:4 }}>⚠ Por favor ingresa la calle principal.</p>}
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:24 }}>
                  <div>
                    <label style={{ display:"block", fontSize:13, fontWeight:600, marginBottom:6 }}>Número / Piso</label>
                    <input value={floor} onChange={e=>setFloor(e.target.value)} placeholder="Ej: Apto 4B" style={inp(false)} />
                  </div>
                  <div>
                    <label style={{ display:"block", fontSize:13, fontWeight:600, marginBottom:6 }}>Referencia</label>
                    <input value={ref} onChange={e=>setRef(e.target.value)} placeholder="Ej: Cerca al parque" style={inp(false)} />
                  </div>
                </div>
                <button onClick={step1Next} style={{ width:"100%", height:52, background:"linear-gradient(135deg, #FF6B2C, #E04510)", color:"#FFF", border:"none", borderRadius:8, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Inter, sans-serif", marginBottom:10, boxShadow:"0 4px 14px rgba(255,107,44,0.4)" }}>
                  Continuar →
                </button>
                <Link to="/frame3" style={{ display:"block", textAlign:"center", padding:12, border:"1.5px solid #CCC", borderRadius:8, fontSize:14, fontWeight:600, color:"#1A1A1A", textDecoration:"none" }}>
                  ← Volver al menú
                </Link>
              </>
            )}

            {step === 2 && (
              <>
                <h2 style={{ fontSize:22, fontWeight:700, color:"#1A1A1A", margin:"0 0 20px" }}>Método de pago</h2>

                {/* Tabs */}
                <div style={{ display:"flex", border:"1.5px solid #F0EBE5", borderRadius:8, overflow:"hidden", marginBottom:24 }}>
                  {(["card","cash","transfer"] as PayMethod[]).map((m,i) => (
                    <button key={m} onClick={() => setPayMethod(m)} style={{
                      flex:1, height:44, fontSize:14, fontWeight:600, cursor:"pointer",
                      background:payMethod===m?"linear-gradient(135deg, #FF6B2C, #E04510)":"#FFF",
                      color:payMethod===m?"#FFF":"#6B7280",
                      border:"none", borderRight:i<2?"1.5px solid #F0EBE5":"none",
                      fontFamily:"Inter, sans-serif",
                      boxShadow:payMethod===m?"inset 0 0 0 1px #E04510":"none",
                    }}>
                      {m==="card"?"💳 Tarjeta":m==="cash"?"💵 Efectivo":"🏦 Transferencia"}
                    </button>
                  ))}
                </div>

                {payMethod === "card" && (
                  <div>
                    <div style={{ marginBottom:14 }}>
                      <label style={{ display:"block", fontSize:13, fontWeight:600, marginBottom:6 }}>Número de tarjeta <span style={{ color:"#c00" }}>*</span></label>
                      <input value={cardNum} onChange={e=>{ setCardNum(fmtCard(e.target.value)); setCardNumErr(false); }} placeholder="1234 5678 9012 3456" style={inp(cardNumErr)} />
                      {cardNumErr && <p role="alert" style={{ fontSize:12, fontWeight:600, color:"#1A1A1A", marginTop:4 }}>⚠ Ingresa un número válido de 16 dígitos.</p>}
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
                      <div>
                        <label style={{ display:"block", fontSize:13, fontWeight:600, marginBottom:6 }}>Vencimiento <span style={{ color:"#c00" }}>*</span></label>
                        <input value={cardExp} onChange={e=>{ setCardExp(fmtExp(e.target.value)); setCardExpErr(false); }} placeholder="MM/AA" maxLength={5} style={inp(cardExpErr)} />
                        {cardExpErr && <p role="alert" style={{ fontSize:12, fontWeight:600, color:"#1A1A1A", marginTop:4 }}>⚠ Formato inválido. Usa MM/AA.</p>}
                      </div>
                      <div>
                        <label style={{ display:"block", fontSize:13, fontWeight:600, marginBottom:6 }}>CVV <span style={{ color:"#c00" }}>*</span></label>
                        <input value={cardCvv} onChange={e=>{ setCardCvv(e.target.value.replace(/\D/g,"").slice(0,3)); setCardCvvErr(false); }} placeholder="123" maxLength={3} style={inp(cardCvvErr)} />
                        {cardCvvErr && <p role="alert" style={{ fontSize:12, fontWeight:600, color:"#1A1A1A", marginTop:4 }}>⚠ CVV inválido (3 dígitos).</p>}
                      </div>
                    </div>
                    <div style={{ marginBottom:14 }}>
                      <label style={{ display:"block", fontSize:13, fontWeight:600, marginBottom:6 }}>Nombre en la tarjeta <span style={{ color:"#c00" }}>*</span></label>
                      <input value={cardName} onChange={e=>{ setCardName(e.target.value); setCardNameErr(false); }} placeholder="ANGEL LOOR" style={inp(cardNameErr)} />
                      {cardNameErr && <p role="alert" style={{ fontSize:12, fontWeight:600, color:"#1A1A1A", marginTop:4 }}>⚠ Ingresa el nombre como aparece en la tarjeta.</p>}
                    </div>
                    <label style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, cursor:"pointer", marginBottom:24 }}>
                      <input type="checkbox" checked={saveCard} onChange={e=>setSaveCard(e.target.checked)} style={{ width:16, height:16 }} />
                      Guardar tarjeta para próximas compras
                    </label>
                  </div>
                )}

                {payMethod === "cash" && (
                  <div style={{ background:"#F5F5F5", border:"1px solid #E0E0E0", borderRadius:10, padding:24, textAlign:"center", marginBottom:24 }}>
                    <span style={{ fontSize:40 }}>💵</span>
                    <p style={{ fontSize:15, fontWeight:700, margin:"12px 0 6px" }}>Pago en efectivo al repartidor</p>
                    <p style={{ fontSize:13, color:"#666", margin:0 }}>El repartidor llevará cambio para billetes de hasta $20.</p>
                  </div>
                )}

                {payMethod === "transfer" && (
                  <div style={{ background:"#F5F5F5", border:"1px solid #E0E0E0", borderRadius:10, padding:24, marginBottom:24 }}>
                    <p style={{ fontSize:14, fontWeight:700, margin:"0 0 12px" }}>Datos para transferencia</p>
                    {[["Banco","Banco Pichincha"],["Cuenta","2200834521"],["Tipo","Ahorros"],["RUC","1792345678001"]].map(([k,v]) => (
                      <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:13, padding:"5px 0", borderBottom:"1px solid #EBEBEB" }}>
                        <span style={{ color:"#888" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span>
                      </div>
                    ))}
                  </div>
                )}

                <button onClick={step2Next} style={{ width:"100%", height:52, background:"linear-gradient(135deg, #FF6B2C, #E04510)", color:"#FFF", border:"none", borderRadius:8, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Inter, sans-serif", marginBottom:10, boxShadow:"0 4px 14px rgba(255,107,44,0.4)" }}>
                  Confirmar pedido →
                </button>
                <button onClick={() => { setStep(1); window.scrollTo(0,0); }} style={{ width:"100%", height:44, background:"transparent", border:"1.5px solid #CCC", borderRadius:8, fontSize:14, fontWeight:600, color:"#1A1A1A", cursor:"pointer", fontFamily:"Inter, sans-serif" }}>
                  ← Volver a dirección
                </button>
              </>
            )}
          </div>

          {/* Right: summary */}
          <div style={{ width:320, flexShrink:0, position:"sticky", top:80 }}>
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
