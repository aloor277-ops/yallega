import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Navbar } from "../components/Navbar";
import { useApp } from "../context/AppContext";

const CATS = ["Todos","Hamburguesas","Pizza","Sushi","Pollo","Postres","Saludable"];
const RATINGS: { label: string; min: number }[] = [
  { label: "3+ estrellas", min: 3 },
  { label: "4+ estrellas", min: 4 },
  { label: "4.5+ estrellas", min: 4.5 },
];
type SortKey = "relevancia" | "rating" | "tiempo" | "az";
const SORT_LABELS: Record<SortKey, string> = { relevancia:"Relevancia", rating:"Mejor calificación", tiempo:"Más rápido", az:"A–Z" };
const RESTAURANTS = [
  { id:1, name:"La Brasa Dorada",      cat:"Pollo",        rating:4.8, time:25, open:true,  promo:false },
  { id:2, name:"Burger Master",        cat:"Hamburguesas", rating:4.6, time:20, open:true,  promo:true  },
  { id:3, name:"Tokyo Sushi",          cat:"Sushi",        rating:4.7, time:35, open:true,  promo:false },
  { id:4, name:"El Rincón Saludable",  cat:"Saludable",    rating:4.9, time:28, open:true,  promo:false },
  { id:5, name:"Postres & Café",       cat:"Postres",      rating:4.5, time:40, open:true,  promo:false },
  { id:6, name:"Pizza Roma",           cat:"Pizza",        rating:4.3, time:30, open:false, promo:false },
];

const EMOJIS: Record<string, string> = { Pollo:"🍗", Hamburguesas:"🍔", Sushi:"🍣", Saludable:"🥗", Postres:"🍰", Pizza:"🍕" };
const CARD_GRAD: Record<string, string> = { Pollo:"linear-gradient(135deg, #FF8C42, #FF4F00)", Hamburguesas:"linear-gradient(135deg, #D4A574, #8B4513)", Sushi:"linear-gradient(135deg, #667EEA, #764BA2)", Saludable:"linear-gradient(135deg, #56AB2F, #A8E063)", Postres:"linear-gradient(135deg, #f093fb, #f5576c)", Pizza:"linear-gradient(135deg, #FEC75A, #FF6B2C)" };

export default function Frame2Restaurants() {
  const navigate = useNavigate();
  const { address } = useApp();
  const [cat, setCat] = useState("Todos");
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [withPromo, setWithPromo] = useState(false);
  const [rating, setRating] = useState(4);
  const [sort, setSort] = useState<SortKey>("relevancia");
  const [sortOpen, setSortOpen] = useState(false);

  const visible = RESTAURANTS
    .filter(r => {
      if (onlyOpen && !r.open) return false;
      if (withPromo && !r.promo) return false;
      if (cat !== "Todos" && r.cat !== cat) return false;
      if (r.rating < rating) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "tiempo") return a.time - b.time;
      if (sort === "az") return a.name.localeCompare(b.name);
      return 0; // relevancia = orden original
    });

  return (
    <div style={{ minHeight:"100vh", background:"#FBF9F7", fontFamily:"Inter, Helvetica Neue, sans-serif" }}>
      <Navbar />
      <div style={{ paddingTop:64 }}>

        {/* Location bar */}
        <div style={{ height:42, background:"#FFF", borderBottom:"1px solid #E8E8E8", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 40px" }}>
          <span style={{ fontSize:13, color:"#1A1A1A" }}>
            📍 Resultados para: <strong>{address}</strong>
          </span>
          <Link to="/" style={{ fontSize:13, color:"#1A1A1A", textDecoration:"underline" }}>
            Cambiar ubicación
          </Link>
        </div>

        <div style={{ display:"flex", padding:"32px 40px", gap:28, alignItems:"flex-start" }}>

          {/* Sidebar */}
          <aside
            aria-label="Panel de filtros"
            style={{ width:240, flexShrink:0, background:"#FFF", borderRadius:12, border:"1px solid #E8E8E8", padding:24, boxShadow:"0 2px 8px rgba(0,0,0,0.05)" }}>
            <p style={{ fontSize:11, fontWeight:700, color:"#999", textTransform:"uppercase", letterSpacing:1.2, borderBottom:"1px solid #EBEBEB", paddingBottom:12, margin:"0 0 20px" }}>Filtros</p>

            <p style={{ fontSize:12, fontWeight:700, color:"#1A1A1A", margin:"0 0 10px" }}>Categoría</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:7, marginBottom:22 }}>
              {CATS.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  aria-pressed={cat===c}
                  style={{
                  padding:"5px 12px", borderRadius:20, fontSize:12, fontWeight:600,
                  border:`1.5px solid ${cat===c?"#FF6B2C":"#E5DDD5"}`,
                  background:cat===c?"#FF6B2C":"#FFF",
                  color:cat===c?"#FFF":"#6B7280",
                  cursor:"pointer", fontFamily:"Inter, sans-serif",
                  boxShadow: cat===c?"0 2px 8px rgba(255,107,44,0.3)":"none",
                }}>{c}</button>
              ))}
            </div>

            <p style={{ fontSize:12, fontWeight:700, color:"#1A1A1A", margin:"0 0 12px" }}>Estado</p>
            {[["Solo abiertos", onlyOpen, () => setOnlyOpen(!onlyOpen)], ["Con promociones", withPromo, () => setWithPromo(!withPromo)]].map(([label, val, fn]: any) => (
              <div key={label as string} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                <span style={{ fontSize:13, color:"#1A1A1A" }}>{label as string}</span>
              <button onClick={fn}
                  role="switch"
                  aria-checked={val as boolean}
                  aria-label={label as string}
                  style={{ width:36, height:20, borderRadius:10, background:val?"#FF6B2C":"#D1D5DB", border:"none", cursor:"pointer", position:"relative", transition:"background .2s" }}>
                  <span style={{ display:"block", width:14, height:14, background:"#FFF", borderRadius:"50%", position:"absolute", top:3, left:val?19:3, transition:"left .2s" }} />
                </button>
              </div>
            ))}

            <p style={{ fontSize:12, fontWeight:700, color:"#1A1A1A", margin:"20px 0 10px" }}>Calificación</p>
            <div style={{ display:"flex", gap:7, marginBottom:24 }}>
              {RATINGS.map(opt => (
                <button key={opt.min} onClick={() => setRating(opt.min)}
                  aria-pressed={rating===opt.min}
                  style={{
                  padding:"5px 10px", borderRadius:20, fontSize:11, fontWeight:600,
                  border:`1.5px solid ${rating===opt.min?"#FF6B2C":"#E5DDD5"}`,
                  background:rating===opt.min?"#FF6B2C":"#FFF",
                  color:rating===opt.min?"#FFF":"#6B7280",
                  cursor:"pointer", fontFamily:"Inter, sans-serif",
                  boxShadow: rating===opt.min?"0 2px 8px rgba(255,107,44,0.3)":"none",
                }}>{opt.label}</button>
              ))}
            </div>

            <button onClick={() => { setCat("Todos"); setOnlyOpen(true); setWithPromo(false); setRating(4); setSort("relevancia"); }}
              style={{ width:"100%", height:38, background:"transparent", border:"1.5px solid #CCC", borderRadius:8, fontSize:13, fontWeight:600, color:"#1A1A1A", cursor:"pointer", fontFamily:"Inter, sans-serif" }}>
              Limpiar filtros
            </button>
          </aside>

          {/* Main */}
          <main style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
              <span style={{ fontSize:13, color:"#666" }}>
                Mostrando <strong>{visible.length}</strong> restaurante{visible.length !== 1 ? "s" : ""} {onlyOpen ? "abiertos" : ""}
              </span>
              <div style={{ position:"relative" }}>
                <button
                  onClick={() => setSortOpen(o => !o)}
                  aria-haspopup="listbox"
                  aria-expanded={sortOpen}
                  aria-label={`Ordenar por: ${SORT_LABELS[sort]}`}
                  style={{ display:"flex", alignItems:"center", gap:8, border:"1px solid #E5DDD5", borderRadius:8, padding:"7px 14px", background:"#FFF", fontSize:13, cursor:"pointer", color:"#1A1A1A", fontFamily:"Inter, sans-serif" }}
                >
                  Ordenar: <strong>{SORT_LABELS[sort]}</strong> ▾
                </button>
                {sortOpen && (
                  <div style={{ position:"absolute", top:40, right:0, background:"#FFF", border:"1px solid #F0EBE5", borderRadius:10, boxShadow:"0 8px 24px rgba(0,0,0,0.1)", width:190, zIndex:50, overflow:"hidden" }}>
                    {(Object.keys(SORT_LABELS) as SortKey[]).map(k => (
                      <button key={k} onClick={() => { setSort(k); setSortOpen(false); }}
                        style={{ display:"block", width:"100%", padding:"10px 16px", border:"none", background:sort===k?"#FFF5F0":"transparent", color:sort===k?"#FF6B2C":"#374151", fontWeight:sort===k?700:400, fontSize:13, cursor:"pointer", textAlign:"left", fontFamily:"Inter, sans-serif" }}
                      >
                        {SORT_LABELS[k]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:20 }}>
              {visible.length === 0 ? (
                <div style={{ gridColumn:"1 / -1", textAlign:"center", padding:"60px 0", color:"#9CA3AF", fontSize:15, border:"1.5px dashed #E5DDD5", borderRadius:12, background:"#FFF" }}>
                  <p style={{ fontSize:32, margin:"0 0 12px" }}>🔍</p>
                  <p style={{ margin:0, fontWeight:600 }}>Sin resultados</p>
                  <p style={{ margin:"6px 0 0", fontSize:13 }}>Prueba cambiando o limpiando los filtros</p>
                </div>
              ) : visible.map(r => {
                const closed = !r.open;
                return (
                  <div key={r.id}
                    role="button"
                    tabIndex={closed ? -1 : 0}
                    aria-label={`${r.name}, ${r.cat}, ${r.rating} estrellas, ${r.time} minutos${closed ? ", cerrado" : ", abierto"}`}
                    aria-disabled={closed}
                    onClick={() => !closed && navigate("/frame3")}
                    onKeyDown={e => { if ((e.key === "Enter" || e.key === " ") && !closed) navigate("/frame3"); }}
                    style={{
                      background:"#FFF", borderRadius:12,
                      border:closed?"1.5px dashed #BBBBBB":"1px solid #E8E8E8",
                      overflow:"hidden", boxShadow:"0 2px 8px rgba(0,0,0,0.05)",
                      opacity:closed?0.5:1, cursor:closed?"not-allowed":"pointer",
                      transition:"transform .15s, box-shadow .15s",
                    }}
                    onMouseEnter={e => { if(!closed){ (e.currentTarget as HTMLElement).style.transform="translateY(-3px)"; (e.currentTarget as HTMLElement).style.boxShadow="0 6px 20px rgba(0,0,0,0.1)"; }}}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform="translateY(0)"; (e.currentTarget as HTMLElement).style.boxShadow="0 2px 8px rgba(0,0,0,0.05)"; }}
                  >
                    <div style={{ height:120, background: CARD_GRAD[r.cat] || "linear-gradient(135deg, #E8E8E8, #CCCCCC)", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                      <span aria-hidden="true" style={{ fontSize:52, filter:"drop-shadow(0 2px 6px rgba(0,0,0,0.3))" }}>{EMOJIS[r.cat] || "🍽"}</span>
                      {r.promo && (
                        <div style={{ position:"absolute", top:10, left:10, background:"#FF6B2C", color:"#FFF", fontSize:10, fontWeight:700, padding:"3px 8px", borderRadius:4, boxShadow:"0 2px 6px rgba(255,107,44,0.4)" }}>PROMO</div>
                      )}
                    </div>
                    <div style={{ padding:16 }}>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:6 }}>
                        <span style={{ fontSize:15, fontWeight:700, color:"#1A1A1A" }}>{r.name}</span>
                        <span style={{ background:closed?"#EF4444":"#10B981", color:"#FFF", fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:4 }}>
                          {closed?"CERRADO":"ABIERTO"}
                        </span>
                      </div>
                      <div style={{ display:"flex", gap:12, fontSize:13, color:"#666" }}>
                        <span>{r.cat}</span>
                        <span style={{ color:"#FF6B2C", fontWeight:700 }}>★{r.rating}</span>
                        <span>{r.time} min</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
