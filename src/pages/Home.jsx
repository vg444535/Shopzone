
import { useNavigate }   from "react-router-dom";
import Hero              from "../components/Hero";
import ProductCard       from "../components/ProductCard";
import FlashSale         from "../components/FlashSale";
import Newsletter        from "../components/Newsletter";
import ReviewCard, { REVIEWS } from "../components/ReviewCard";
import { SkeletonGrid }  from "../components/SkeletonCard";
import useProducts       from "../hooks/useProducts";

// ── Category icons map ──────────────────────────────
const CAT_ICONS = {
  "smartphones":    { icon: "📱", label: "Smartphones"  },
  "laptops":        { icon: "💻", label: "Laptops"      },
  "fragrances":     { icon: "🌸", label: "Fragrances"   },
  "skincare":       { icon: "💆", label: "Skincare"     },
  "groceries":      { icon: "🛒", label: "Groceries"    },
  "home-decoration":{ icon: "🏠", label: "Home Decor"   },
  "furniture":      { icon: "🪑", label: "Furniture"    },
  "tops":           { icon: "👕", label: "Tops"         },
  "womens-dresses": { icon: "👗", label: "Dresses"      },
  "mens-watches":   { icon: "⌚", label: "Watches"      },
};

// ── Promo banner data ──────────────────────────────
const PROMOS = [
  { title: "📱 Electronics Sale", sub: "Up to 50% off on phones & laptops", cat: "smartphones", bg: "linear-gradient(135deg,#6c63ff,#4f46e5)" },
  { title: "👗 Fashion Week",     sub: "New collection — trending styles",   cat: "tops",        bg: "linear-gradient(135deg,#ff6584,#e53e6d)" },
  { title: "💆 Beauty Deals",     sub: "Skincare & fragrances at best price",cat: "skincare",    bg: "linear-gradient(135deg,#00c853,#009624)" },
  { title: "🏠 Home & Living",    sub: "Refresh your space with home decor", cat: "furniture",   bg: "linear-gradient(135deg,#ff9f43,#e67e22)" },
];

// ═══════════════════════════════════════════════════
const Home = () => {
  const navigate = useNavigate();

  // Fetch all products once and slice for sections
  const { products, loading } = useProducts({ limit: 30 });

  const bestSellers = products.filter(p => p.rating >= 4.5).slice(0, 8);
  const newArrivals = products.slice(20, 28);

  return (
    <div>

      {/* ── HERO ── */}
      <Hero />

      {/* ── PROMO STRIP ── */}
      <div style={s.promoStrip}>
        {["✓ Free Shipping on $50+","✓ Easy 30-Day Returns","✓ Secure Payment","✓ 24/7 Support"].map(t => (
          <span key={t} style={s.promoItem}>{t}</span>
        ))}
      </div>

      {/* ── SHOP BY CATEGORY ── */}
      <section className="section">
        <div className="sec-header">
          <div>
            <div className="sec-title">Shop by <span>Category</span></div>
            <div className="sec-sub">Browse our wide range of product categories</div>
          </div>
          <button className="see-all" onClick={() => navigate("/products")}>
            View All →
          </button>
        </div>

        <div style={s.catGrid}>
          {Object.entries(CAT_ICONS).map(([slug, { icon, label }]) => (
            <div
              key={slug}
              style={s.catCard}
              onClick={() => navigate(`/products?cat=${slug}`)}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "#6c63ff";
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 8px 30px rgba(108,99,255,0.2)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "transparent";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
              }}
              role="button"
              tabIndex={0}
              aria-label={`Browse ${label}`}
            >
              <div style={s.catIcon}>{icon}</div>
              <div style={s.catName}>{label}</div>
              <div style={s.catCount}>{Math.floor(Math.random() * 200 + 50)}+ items</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="section" style={{ background: "var(--bg)" }}>
        <div className="sec-header">
          <div>
            <div className="sec-title">🏆 Best <span>Sellers</span></div>
            <div className="sec-sub">Top-rated products loved by our customers</div>
          </div>
          <button className="see-all" onClick={() => navigate("/products?sort=rating")}>
            See All →
          </button>
        </div>

        {loading
          ? <SkeletonGrid count={8} />
          : <div className="prod-grid">
              {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        }
      </section>

      {/* ── FLASH SALE ── */}
      <FlashSale products={products} />

      {/* ── PROMO BANNERS ── */}
      <section className="section">
        <div style={s.promoGrid}>
          {PROMOS.map((p) => (
            <div
              key={p.title}
              style={{ ...s.promoCard, background: p.bg }}
              onClick={() => navigate(`/products?cat=${p.cat}`)}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              role="button"
              tabIndex={0}
            >
              <div style={s.promoShape} />
              <h3 style={s.promoTitle}>{p.title}</h3>
              <p  style={s.promoSub}>{p.sub}</p>
              <button style={s.promoBtn}>Shop Now →</button>
            </div>
          ))}
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      <section className="section">
        <div className="sec-header">
          <div>
            <div className="sec-title">✨ New <span>Arrivals</span></div>
            <div className="sec-sub">Fresh products just added to our store</div>
          </div>
          <button className="see-all" onClick={() => navigate("/products")}>
            See All →
          </button>
        </div>

        {loading
          ? <SkeletonGrid count={8} />
          : <div className="prod-grid">
              {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        }
      </section>

      {/* ── CUSTOMER REVIEWS ── */}
      <section className="section" style={{ background: "var(--bg)" }}>
        <div className="sec-header">
          <div>
            <div className="sec-title">💬 Customer <span>Reviews</span></div>
            <div className="sec-sub">What our happy customers say about us</div>
          </div>
        </div>
        <div style={s.reviewsGrid}>
          {REVIEWS.map((r, i) => (
            <ReviewCard key={i} review={r} index={i} />
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <Newsletter />

    </div>
  );
};

// ── Styles ─────────────────────────────────────────
const s = {
  promoStrip: {
    background: "#6c63ff", display: "flex",
    justifyContent: "center", gap: "40px",
    padding: "10px 20px", flexWrap: "wrap",
  },
  promoItem: { fontSize: ".8rem", fontWeight: 600, color: "#fff" },

  // Categories
  catGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
    gap: "14px",
  },
  catCard: {
    background: "var(--card)", borderRadius: "12px",
    padding: "20px 12px", textAlign: "center",
    cursor: "pointer", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    transition: "all .25s", border: "2px solid transparent",
  },
  catIcon:  { fontSize: "2.4rem", marginBottom: "10px" },
  catName:  { fontSize: ".82rem", fontWeight: 600, color: "var(--dark)" },
  catCount: { fontSize: ".7rem", color: "var(--muted)", marginTop: "3px" },

  // Promo banners
  promoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
  },
  promoCard: {
    borderRadius: "12px", padding: "26px 20px",
    cursor: "pointer", position: "relative",
    overflow: "hidden", transition: "transform .2s",
  },
  promoShape: {
    position: "absolute", right: "-20px", top: "-20px",
    width: "100px", height: "100px", borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
  },
  promoTitle: { fontSize: "1rem", fontWeight: 700, color: "#fff", marginBottom: "6px", position: "relative", zIndex: 1 },
  promoSub:   { fontSize: ".78rem", color: "rgba(255,255,255,.82)", marginBottom: "14px", position: "relative", zIndex: 1 },
  promoBtn: {
    background: "rgba(255,255,255,0.2)", color: "#fff",
    border: "1px solid rgba(255,255,255,.35)", padding: "7px 16px",
    borderRadius: "6px", fontSize: ".78rem", fontWeight: 600,
    cursor: "pointer", position: "relative", zIndex: 1,
  },

  // Reviews
  reviewsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "16px",
  },
};

export default Home;














