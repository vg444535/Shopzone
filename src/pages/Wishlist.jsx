// ═══════════════════════════════════════════════════
// src/pages/Wishlist.jsx
// PURPOSE: Wishlist page — save & manage favorites
// FEATURES: Remove, Move to Cart, Clear All
// ═══════════════════════════════════════════════════

import { useNavigate, Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useToast }    from "../components/Toast";

const Wishlist = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    wishlist, wishlistCount,
    removeFromWishlist, moveToCart, clearWishlist,
  } = useWishlist();

  // ── Empty state ────────────────────────────────
  if (wishlist.length === 0) return (
    <div style={s.emptyPage}>
      <div style={s.emptyIcon}>❤️</div>
      <h2 style={s.emptyTitle}>Your Wishlist is Empty</h2>
      <p style={s.emptySub}>Save items you love and come back to them anytime.</p>
      <button style={s.shopBtn} onClick={() => navigate("/products")}>
        Discover Products →
      </button>
    </div>
  );

  return (
    <div style={s.page}>

      {/* ── Page Header ── */}
      <div style={s.header}>
        <div>
          <h1 style={s.title}>❤️ My Wishlist</h1>
          <p style={s.subtitle}>{wishlistCount} saved items</p>
        </div>
        <button
          style={s.clearBtn}
          onClick={() => { clearWishlist(); showToast("Wishlist cleared", "info"); }}
        >
          🗑 Clear All
        </button>
      </div>

      {/* ── Wishlist Grid ── */}
      <div style={s.grid}>
        {wishlist.map((item) => {
          const disc = Math.round(item.discountPercentage || 0);
          const origPrice = disc > 0
            ? (item.price / (1 - disc / 100)).toFixed(2)
            : null;

          return (
            <div key={item.id} style={s.card}>

              {/* Remove button */}
              <button
                style={s.removeBtn}
                onClick={() => {
                  removeFromWishlist(item.id);
                  showToast("💔 Removed from wishlist", "info");
                }}
                aria-label="Remove from wishlist"
              >✕</button>

              {/* Discount badge */}
              {disc > 0 && (
                <span style={s.badge}>-{disc}%</span>
              )}

              {/* Product image */}
              <Link to={`/products/${item.id}`} style={s.imgLink}>
                <div style={s.imgWrap}>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    style={s.img}
                    loading="lazy"
                  />
                </div>
              </Link>

              {/* Card body */}
              <div style={s.body}>
                <div style={s.category}>
                  {typeof item.category === "string"
                    ? item.category.replace(/-/g, " ")
                    : item.category?.name || ""}
                </div>

                <Link to={`/products/${item.id}`} style={s.nameLink}>
                  <div style={s.name}>{item.title}</div>
                </Link>

                {item.brand && (
                  <div style={s.brand}>by {item.brand}</div>
                )}

                {/* Stars */}
                <div style={s.stars}>
                  {[1,2,3,4,5].map(star => (
                    <span
                      key={star}
                      style={{ color: star <= Math.round(item.rating) ? "#f59e0b" : "#d1d5db", fontSize: ".82rem" }}
                    >★</span>
                  ))}
                  <span style={s.ratingNum}>({item.rating})</span>
                </div>

                {/* Price */}
                <div style={s.priceRow}>
                  <span style={s.priceNow}>${item.price}</span>
                  {origPrice && (
                    <span style={s.priceWas}>${origPrice}</span>
                  )}
                </div>

                {/* Stock */}
                <div style={{
                  ...s.stock,
                  color: item.stock > 0 ? "#00c853" : "#ff6584"
                }}>
                  {item.stock > 0 ? "✓ In Stock" : "✕ Out of Stock"}
                </div>

                {/* Action buttons */}
                <div style={s.actions}>
                  <button
                    style={s.moveBtn}
                    onClick={() => {
                      moveToCart(item);
                      showToast(`✅ ${item.title.slice(0,22)}... moved to cart!`, "success");
                    }}
                    disabled={item.stock === 0}
                  >
                    🛒 Move to Cart
                  </button>
                  <Link to={`/products/${item.id}`} style={s.viewBtn}>
                    👁 View
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const s = {
  emptyPage:   { textAlign: "center", padding: "80px 24px" },
  emptyIcon:   { fontSize: "4rem", marginBottom: "16px" },
  emptyTitle:  { fontSize: "1.5rem", fontWeight: 700, color: "var(--dark)", marginBottom: "8px" },
  emptySub:    { fontSize: ".9rem", color: "var(--muted)", marginBottom: "24px" },
  shopBtn:     { background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 28px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer" },

  page:        { padding: "24px", maxWidth: "1280px", margin: "0 auto" },
  header:      { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px", flexWrap: "wrap", gap: "12px" },
  title:       { fontSize: "1.6rem", fontWeight: 800, color: "var(--dark)" },
  subtitle:    { fontSize: ".85rem", color: "var(--muted)", marginTop: "4px" },
  clearBtn:    { background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "8px", padding: "9px 16px", fontSize: ".82rem", fontWeight: 600, cursor: "pointer" },

  grid:        { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: "18px" },
  card:        { background: "var(--card)", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", overflow: "hidden", position: "relative", display: "flex", flexDirection: "column", transition: "transform .25s, box-shadow .25s" },

  removeBtn:   { position: "absolute", top: "10px", right: "10px", zIndex: 2, background: "rgba(255,255,255,0.9)", border: "none", width: "28px", height: "28px", borderRadius: "50%", cursor: "pointer", fontSize: ".8rem", color: "#dc2626", display: "flex", alignItems: "center", justifyContent: "center" },
  badge:       { position: "absolute", top: "10px", left: "10px", zIndex: 2, background: "#ff6584", color: "#fff", fontSize: ".62rem", fontWeight: 700, padding: "3px 7px", borderRadius: "4px" },

  imgLink:     { display: "block", textDecoration: "none" },
  imgWrap:     { height: "180px", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" },
  img:         { maxHeight: "150px", maxWidth: "100%", objectFit: "contain", transition: "transform .3s" },

  body:        { padding: "12px", flex: 1, display: "flex", flexDirection: "column", gap: "5px" },
  category:    { fontSize: ".68rem", color: "#6c63ff", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".5px" },
  nameLink:    { textDecoration: "none" },
  name:        { fontSize: ".88rem", fontWeight: 600, color: "var(--dark)", lineHeight: 1.3, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" },
  brand:       { fontSize: ".72rem", color: "var(--muted)" },
  stars:       { display: "flex", alignItems: "center", gap: "1px" },
  ratingNum:   { fontSize: ".7rem", color: "var(--muted)", marginLeft: "3px" },
  priceRow:    { display: "flex", alignItems: "baseline", gap: "6px" },
  priceNow:    { fontSize: "1.05rem", fontWeight: 700, color: "var(--dark)" },
  priceWas:    { fontSize: ".76rem", color: "var(--muted)", textDecoration: "line-through" },
  stock:       { fontSize: ".72rem", fontWeight: 600 },

  actions:     { display: "flex", gap: "6px", marginTop: "auto", paddingTop: "8px" },
  moveBtn:     { flex: 1, background: "#6c63ff", color: "#fff", border: "none", borderRadius: "7px", padding: "9px 6px", fontSize: ".76rem", fontWeight: 600, cursor: "pointer" },
  viewBtn:     { background: "var(--bg)", color: "var(--dark)", border: "1px solid var(--border)", borderRadius: "7px", padding: "9px 10px", fontSize: ".76rem", fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center" },
};

export default Wishlist;