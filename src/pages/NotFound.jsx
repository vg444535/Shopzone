
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const NotFound = () => {
  const navigate    = useNavigate();
  const [count, setCount] = useState(10);

  // Auto-redirect to home after 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(c => {
        if (c <= 1) { clearInterval(interval); navigate("/"); }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const QUICK_LINKS = [
    { label: "🏠 Home",         to: "/"          },
    { label: "📦 Products",     to: "/products"  },
    { label: "🛒 Cart",         to: "/cart"      },
    { label: "❤️ Wishlist",     to: "/wishlist"  },
    { label: "👤 Login",        to: "/login"     },
  ];

  return (
    <div style={s.page}>
      <div style={s.card}>

        {/* Animated 404 */}
        <div style={s.errorCode}>
          <span style={s.four}>4</span>
          <span style={s.zero}>0</span>
          <span style={s.four}>4</span>
        </div>

        {/* Icon */}
        <div style={s.icon}>🔍</div>

        {/* Message */}
        <h1 style={s.title}>Page Not Found</h1>
        <p style={s.subtitle}>
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Auto redirect */}
        <div style={s.countdown}>
          Redirecting to home in <strong style={s.countNum}>{count}</strong> seconds...
        </div>

        {/* Action buttons */}
        <div style={s.actions}>
          <button style={s.homeBtn} onClick={() => navigate("/")}>
            🏠 Go to Home
          </button>
          <button style={s.backBtn} onClick={() => navigate(-1)}>
            ← Go Back
          </button>
        </div>

        {/* Quick links */}
        <div style={s.quickLinksSection}>
          <p style={s.quickLinksTitle}>Or visit one of these pages:</p>
          <div style={s.quickLinks}>
            {QUICK_LINKS.map(link => (
              <button
                key={link.to}
                style={s.quickLink}
                onClick={() => navigate(link.to)}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "#6c63ff";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.borderColor = "#6c63ff";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "var(--bg)";
                  e.currentTarget.style.color = "var(--dark)";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-12px); }
        }
        @keyframes spin404 {
          0%   { transform: rotate(0deg) scale(1); }
          50%  { transform: rotate(180deg) scale(1.2); }
          100% { transform: rotate(360deg) scale(1); }
        }
      `}</style>
    </div>
  );
};

const s = {
  page:              { minHeight:"80vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"32px 16px", background:"var(--bg)" },
  card:              { background:"var(--card)", borderRadius:"20px", padding:"48px 32px", maxWidth:"540px", width:"100%", boxShadow:"0 12px 50px rgba(0,0,0,0.1)", textAlign:"center" },

  errorCode:         { display:"flex", justifyContent:"center", gap:"4px", marginBottom:"16px" },
  four:              { fontSize:"6rem", fontWeight:900, color:"#6c63ff", animation:"bounce 1s ease-in-out infinite", display:"inline-block" },
  zero:              { fontSize:"6rem", fontWeight:900, color:"#ff6584", animation:"spin404 3s linear infinite", display:"inline-block" },

  icon:              { fontSize:"3rem", marginBottom:"16px" },
  title:             { fontSize:"1.6rem", fontWeight:800, color:"var(--dark)", marginBottom:"10px" },
  subtitle:          { fontSize:".9rem", color:"var(--muted)", lineHeight:1.6, marginBottom:"20px" },

  countdown:         { background:"rgba(108,99,255,.08)", border:"1px solid rgba(108,99,255,.2)", borderRadius:"8px", padding:"10px 16px", fontSize:".82rem", color:"var(--muted)", marginBottom:"24px" },
  countNum:          { color:"#6c63ff", fontSize:"1rem" },

  actions:           { display:"flex", gap:"12px", justifyContent:"center", marginBottom:"28px", flexWrap:"wrap" },
  homeBtn:           { background:"#6c63ff", color:"#fff", border:"none", borderRadius:"8px", padding:"12px 26px", fontSize:".9rem", fontWeight:700, cursor:"pointer", transition:"all .2s" },
  backBtn:           { background:"var(--bg)", color:"var(--dark)", border:"1px solid var(--border)", borderRadius:"8px", padding:"12px 26px", fontSize:".9rem", fontWeight:600, cursor:"pointer" },

  quickLinksSection: { borderTop:"1px solid var(--border)", paddingTop:"22px" },
  quickLinksTitle:   { fontSize:".82rem", color:"var(--muted)", marginBottom:"14px" },
  quickLinks:        { display:"flex", flexWrap:"wrap", gap:"8px", justifyContent:"center" },
  quickLink:         { background:"var(--bg)", color:"var(--dark)", border:"1px solid var(--border)", borderRadius:"7px", padding:"8px 14px", fontSize:".8rem", fontWeight:500, cursor:"pointer", transition:"all .2s" },
};

export default NotFound;