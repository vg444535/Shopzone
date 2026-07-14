// ═══════════════════════════════════════════════════
// src/components/Hero.jsx
// PURPOSE: Home page hero banner
// FEATURES: CTA buttons, stats, animated visual
// ═══════════════════════════════════════════════════

import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section style={s.hero}>
      {/* Background shapes */}
      <div style={s.shape1} />
      <div style={s.shape2} />

      {/* Left content */}
      <div style={s.content}>
        <div style={s.badge}>🔥 MEGA SALE — Up to 60% OFF</div>
        <h1 style={s.heading}>
          Discover <span style={s.highlight}>Everything</span>
          <br />You Love to Buy
        </h1>
        <p style={s.subText}>
          Explore thousands of products from top brands — fashion,
          electronics, beauty & more. All at unbeatable prices.
        </p>

        {/* CTA Buttons */}
        <div style={s.btns}>
          <button
            style={s.btnPrimary}
            onClick={() => navigate("/products")}
          >
            Shop Now →
          </button>
          <button
            style={s.btnOutline}
            onClick={() => navigate("/products?sale=true")}
          >
            Flash Sale ⚡
          </button>
        </div>

        {/* Stats */}
        <div style={s.stats}>
          {[
            { num: "50K+",  lbl: "Products"  },
            { num: "200+",  lbl: "Brands"    },
            { num: "1M+",   lbl: "Customers" },
            { num: "4.9★",  lbl: "Rating"    },
          ].map((stat) => (
            <div key={stat.lbl} style={s.stat}>
              <div style={s.statNum}>{stat.num}</div>
              <div style={s.statLbl}>{stat.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right visual */}
      <div style={s.visual}>🛍️</div>

      {/* Animation keyframes */}
      <style>{`
        @keyframes floatAnim {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-18px); }
        }
      `}</style>
    </section>
  );
};

const s = {
  hero: {
    background: "linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%)",
    color: "#fff", padding: "64px 32px",
    display: "flex", alignItems: "center",
    justifyContent: "space-between", gap: "32px",
    flexWrap: "wrap", position: "relative", overflow: "hidden",
  },
  shape1: {
    position: "absolute", width: "420px", height: "420px",
    background: "radial-gradient(circle,rgba(108,99,255,.28),transparent 70%)",
    right: "-80px", top: "-80px", pointerEvents: "none",
  },
  shape2: {
    position: "absolute", width: "260px", height: "260px",
    background: "radial-gradient(circle,rgba(255,101,132,.18),transparent 70%)",
    left: "30%", bottom: "-70px", pointerEvents: "none",
  },
  content:   { maxWidth: "540px", zIndex: 1 },
  badge: {
    background: "rgba(108,99,255,.25)", border: "1px solid rgba(108,99,255,.4)",
    color: "#a78bfa", padding: "5px 14px", borderRadius: "20px",
    fontSize: ".78rem", fontWeight: 600,
    display: "inline-block", marginBottom: "16px",
  },
  heading: {
    fontSize: "2.6rem", fontWeight: 800,
    lineHeight: 1.2, marginBottom: "14px",
  },
  highlight: { color: "#6c63ff" },
  subText: {
    color: "rgba(255,255,255,.72)", fontSize: ".95rem",
    marginBottom: "26px", lineHeight: 1.6,
  },
  btns:       { display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "32px" },
  btnPrimary: {
    background: "#6c63ff", color: "#fff",
    padding: "12px 28px", borderRadius: "8px",
    fontWeight: 700, fontSize: ".9rem", border: "none",
    cursor: "pointer", transition: "all .2s",
  },
  btnOutline: {
    background: "transparent", color: "#fff",
    padding: "12px 28px", borderRadius: "8px",
    fontWeight: 600, fontSize: ".9rem",
    border: "2px solid rgba(255,255,255,.35)",
    cursor: "pointer", transition: "all .2s",
  },
  stats:   { display: "flex", gap: "28px", flexWrap: "wrap" },
  stat:    { textAlign: "center" },
  statNum: { fontSize: "1.5rem", fontWeight: 800, color: "#6c63ff" },
  statLbl: { fontSize: ".72rem", color: "rgba(255,255,255,.6)" },
  visual: {
    fontSize: "9rem", zIndex: 1, flexShrink: 0,
    animation: "floatAnim 3s ease-in-out infinite",
  },
};

export default Hero;