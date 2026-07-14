
import { useState, useEffect } from "react";
import Navbar    from "./components/Navbar";
import Footer    from "./components/Footer";
import CartPanel from "./components/CartPanel";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  const [showCart,  setShowCart]  = useState(false);
  const [showBtt,   setShowBtt]   = useState(false); // Back to Top

  // ── Show/hide back-to-top on scroll ─────────────
  useEffect(() => {
    const onScroll = () => setShowBtt(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Prevent body scroll when cart is open ───────
  useEffect(() => {
    document.body.style.overflow = showCart ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [showCart]);

  return (
    <div className="app-wrapper">

      {/* ── Navbar — pass cart toggle ── */}
      <Navbar onCartOpen={() => setShowCart(true)} />

      {/* ── Page content changes per route ── */}
      <main className="main-content">
        <AppRoutes />
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Slide-in Cart Panel ── */}
      {showCart && (
        <CartPanel onClose={() => setShowCart(false)} />
      )}

      {/* ── Back to Top Button ── */}
      {showBtt && (
        <button
          style={s.btt}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      )}

      {/* ── Global animation keyframes ── */}
      <style>{`
        @keyframes slidePanel {
          from { transform: translateX(100%); }
          to   { transform: translateX(0);    }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        .app-wrapper {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main-content {
          flex: 1;
          animation: fadeIn 0.3s ease;
        }

        /* ── Responsive: hide sidebar on mobile ── */
        @media (max-width: 768px) {
          /* Navbar hamburger visible */
          .nav-hamburger { display: flex !important; }
          /* Sidebar filter hidden by default */
          .sidebar-filter { display: none; }
          /* Product grid 2 columns */
          .prod-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
          }
          /* Hero adjustments */
          .hero-visual { display: none !important; }
          /* Checkout layout stacks */
          .checkout-layout {
            grid-template-columns: 1fr !important;
          }
          /* Cart layout stacks */
          .cart-layout {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .prod-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .cat-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }

        /* ── Product card overlay on hover ── */
        .prod-card:hover .prod-overlay {
          opacity: 1 !important;
        }

        /* ── Smooth transitions ── */
        * { transition-property: background-color, border-color, color;
            transition-duration: 0.2s; }

        /* ── Custom scrollbar ── */
        ::-webkit-scrollbar       { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: #6c63ff; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #5a52d5; }

        /* ── Focus ring for accessibility ── */
        button:focus-visible,
        a:focus-visible,
        input:focus-visible {
          outline: 2px solid #6c63ff;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
};

const s = {
  btt: {
    position:   "fixed",
    bottom:     "28px",
    right:      "28px",
    zIndex:     999,
    background: "#6c63ff",
    color:      "#fff",
    border:     "none",
    width:      "44px",
    height:     "44px",
    borderRadius: "50%",
    fontSize:   "1.2rem",
    fontWeight: 700,
    cursor:     "pointer",
    boxShadow:  "0 4px 16px rgba(108,99,255,0.4)",
    display:    "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all .2s",
  },
};

export default App;














