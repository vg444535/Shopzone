
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

const OrderSuccess = () => {
  const navigate       = useNavigate();
  const [params]       = useSearchParams();
  const orderId        = params.get("orderId") || "SZ" + Date.now().toString().slice(-8);
  const [show, setShow]= useState(false);
  const [step, setStep]= useState(0);

  // Animate steps in sequence
  useEffect(() => {
    const t1 = setTimeout(() => setShow(true), 100);
    const t2 = setTimeout(() => setStep(1), 400);
    const t3 = setTimeout(() => setStep(2), 800);
    const t4 = setTimeout(() => setStep(3), 1200);
    return () => [t1,t2,t3,t4].forEach(clearTimeout);
  }, []);

  const estimatedDate = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000)
    .toLocaleDateString("en-IN", { weekday:"long", year:"numeric", month:"long", day:"numeric" });

  return (
    <div style={s.page}>
      <div style={{
        ...s.card,
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.5s ease",
      }}>

        {/* ── Success animation ── */}
        <div style={s.iconWrap}>
          <div style={s.circle}>
            <span style={s.checkmark}>✓</span>
          </div>
          {/* Confetti dots */}
          {["#6c63ff","#ff6584","#00c853","#ff9f43","#0ea5e9"].map((c, i) => (
            <div key={i} style={{
              ...s.confetti,
              background: c,
              top: `${[10,5,15,8,12][i]}%`,
              left: `${[15,50,80,30,65][i]}%`,
              animationDelay: `${i * 0.15}s`,
            }} />
          ))}
        </div>

        {/* ── Title ── */}
        <h1 style={s.title}>Order Placed Successfully! 🎉</h1>
        <p style={s.subtitle}>
          Thank you for shopping with <strong>ShopZone</strong>!
          Your order has been confirmed and is being processed.
        </p>

        {/* ── Order ID ── */}
        <div style={s.orderIdBox}>
          <span style={s.orderIdLabel}>Order ID</span>
          <span style={s.orderId}>#{orderId}</span>
          <button
            style={s.copyBtn}
            onClick={() => {
              navigator.clipboard?.writeText(orderId);
            }}
            title="Copy order ID"
          >
            📋 Copy
          </button>
        </div>

        {/* ── Order Steps ── */}
        <div style={s.steps}>
          {[
            { icon:"✅", label:"Order Confirmed",    desc:"We've received your order"         },
            { icon:"📦", label:"Being Packed",        desc:"Your items are being packed"        },
            { icon:"🚚", label:"Out for Delivery",   desc:"Estimated: " + estimatedDate        },
            { icon:"🏠", label:"Delivered",           desc:"Enjoy your purchase!"               },
          ].map((st, i) => (
            <div key={i} style={s.stepItem}>
              <div style={{
                ...s.stepIcon,
                background: step > i ? "#6c63ff" : "var(--border)",
                color:      step > i ? "#fff"    : "var(--muted)",
                transform:  step > i ? "scale(1.1)" : "scale(1)",
                transition: "all 0.3s ease",
              }}>
                {st.icon}
              </div>
              {i < 3 && (
                <div style={{
                  ...s.stepConnector,
                  background: step > i + 1 ? "#6c63ff" : "var(--border)",
                }} />
              )}
              <div style={s.stepText}>
                <div style={{
                  ...s.stepLabel,
                  color: step > i ? "#6c63ff" : "var(--muted)",
                  fontWeight: step > i ? 700 : 400,
                }}>
                  {st.label}
                </div>
                <div style={s.stepDesc}>{st.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Info boxes ── */}
        <div style={s.infoGrid}>
          <div style={s.infoBox}>
            <div style={s.infoIcon}>📧</div>
            <div style={s.infoLabel}>Confirmation Email</div>
            <div style={s.infoVal}>Sent to your email address</div>
          </div>
          <div style={s.infoBox}>
            <div style={s.infoIcon}>🚚</div>
            <div style={s.infoLabel}>Estimated Delivery</div>
            <div style={s.infoVal}>3–5 Business Days</div>
          </div>
          <div style={s.infoBox}>
            <div style={s.infoIcon}>📞</div>
            <div style={s.infoLabel}>Need Help?</div>
            <div style={s.infoVal}>1800-123-4567 (24/7)</div>
          </div>
        </div>

        {/* ── Action buttons ── */}
        <div style={s.actions}>
          <button
            style={s.shopBtn}
            onClick={() => navigate("/products")}
          >
            🛍️ Continue Shopping
          </button>
          <Link to="/profile" style={s.ordersBtn}>
            📋 View My Orders
          </Link>
        </div>

        <Link to="/" style={s.homeLink}>← Back to Home</Link>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes popIn {
          0%   { transform: scale(0); opacity: 0; }
          70%  { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes confettiFall {
          0%   { transform: translateY(-10px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(60px) rotate(180deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const s = {
  page:          { minHeight:"80vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"32px 16px", background:"var(--bg)" },
  card:          { background:"var(--card)", borderRadius:"20px", padding:"40px 32px", maxWidth:"620px", width:"100%", boxShadow:"0 12px 50px rgba(0,0,0,0.12)", textAlign:"center", position:"relative", overflow:"hidden" },

  // Icon
  iconWrap:      { position:"relative", display:"inline-block", marginBottom:"20px" },
  circle:        { width:"90px", height:"90px", borderRadius:"50%", background:"linear-gradient(135deg,#6c63ff,#4f46e5)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto", animation:"popIn .5s ease forwards" },
  checkmark:     { fontSize:"2.5rem", color:"#fff", fontWeight:800 },
  confetti:      { position:"absolute", width:"10px", height:"10px", borderRadius:"50%", animation:"confettiFall 1.5s ease forwards" },

  title:         { fontSize:"1.6rem", fontWeight:800, color:"var(--dark)", marginBottom:"8px" },
  subtitle:      { fontSize:".9rem", color:"var(--muted)", marginBottom:"24px", lineHeight:1.6 },

  // Order ID
  orderIdBox:    { background:"rgba(108,99,255,.08)", border:"1px solid rgba(108,99,255,.2)", borderRadius:"10px", padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"center", gap:"12px", marginBottom:"28px", flexWrap:"wrap" },
  orderIdLabel:  { fontSize:".8rem", color:"var(--muted)", fontWeight:600 },
  orderId:       { fontSize:"1.1rem", fontWeight:800, color:"#6c63ff", letterSpacing:"1px" },
  copyBtn:       { background:"var(--bg)", border:"1px solid var(--border)", borderRadius:"6px", padding:"5px 12px", fontSize:".75rem", cursor:"pointer", color:"var(--dark)" },

  // Steps
  steps:         { display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"28px", gap:"4px" },
  stepItem:      { display:"flex", flexDirection:"column", alignItems:"center", flex:1, position:"relative" },
  stepIcon:      { width:"44px", height:"44px", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem", marginBottom:"8px", transition:"all .3s" },
  stepConnector: { position:"absolute", top:"22px", left:"52%", right:"-48%", height:"2px", zIndex:0, transition:"background .3s" },
  stepText:      { textAlign:"center" },
  stepLabel:     { fontSize:".75rem", transition:"all .3s" },
  stepDesc:      { fontSize:".65rem", color:"var(--muted)", marginTop:"2px", lineHeight:1.3 },

  // Info grid
  infoGrid:      { display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"12px", marginBottom:"24px" },
  infoBox:       { background:"var(--bg)", borderRadius:"10px", padding:"14px 10px" },
  infoIcon:      { fontSize:"1.4rem", marginBottom:"6px" },
  infoLabel:     { fontSize:".72rem", fontWeight:600, color:"var(--dark)", marginBottom:"3px" },
  infoVal:       { fontSize:".68rem", color:"var(--muted)" },

  // Actions
  actions:       { display:"flex", gap:"12px", justifyContent:"center", marginBottom:"16px", flexWrap:"wrap" },
  shopBtn:       { background:"#6c63ff", color:"#fff", border:"none", borderRadius:"8px", padding:"12px 24px", fontSize:".9rem", fontWeight:700, cursor:"pointer" },
  ordersBtn:     { background:"var(--bg)", color:"var(--dark)", border:"1px solid var(--border)", borderRadius:"8px", padding:"12px 24px", fontSize:".9rem", fontWeight:600, textDecoration:"none", display:"flex", alignItems:"center" },
  homeLink:      { fontSize:".8rem", color:"var(--muted)", textDecoration:"none" },
};

export default OrderSuccess;














