// ═══════════════════════════════════════════════════
// src/components/ProductCard.jsx
// PURPOSE: Reusable product card used on every page
// FEATURES: Add to Cart, Wishlist, Quick View, Rating
// ═══════════════════════════════════════════════════

import { memo } from "react";
import { Link } from "react-router-dom";
import { useCart }     from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

// ── Star Rating Helper ─────────────────────────────
const StarRating = ({ rating }) => {
  return (
    <div style={s.stars}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{ color: star <= Math.round(rating) ? "#f59e0b" : "#d1d5db", fontSize: ".85rem" }}
        >
          ★
        </span>
      ))}
      <span style={s.ratingNum}>({rating})</span>
    </div>
  );
};

// ── Get discount percentage ────────────────────────
const getDiscount = (product) => {
  return Math.round(product.discountPercentage || 0);
};

// ── Get original price ─────────────────────────────
const getOriginalPrice = (price, discPct) => {
  if (!discPct) return null;
  return (price / (1 - discPct / 100)).toFixed(2);
};

// ── Badge logic ────────────────────────────────────
const getBadge = (product) => {
  if (product.discountPercentage >= 20) return { text: `${Math.round(product.discountPercentage)}% OFF`, type: "sale" };
  if (product.stock <= 5)               return { text: "LOW STOCK", type: "hot" };
  if (product.rating >= 4.8)            return { text: "TOP RATED", type: "new" };
  return null;
};

// ── Badge colors ───────────────────────────────────
const BADGE_COLORS = {
  sale: { bg: "#ff6584", color: "#fff" },
  new:  { bg: "#00c853", color: "#fff" },
  hot:  { bg: "#ff9f43", color: "#fff" },
};

// ═══════════════════════════════════════════════════
// PRODUCT CARD COMPONENT
// memo() = only re-renders if props change (performance)
// ═══════════════════════════════════════════════════
const ProductCard = memo(({ product }) => {
  const { addToCart }       = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const disc      = getDiscount(product);
  const origPrice = getOriginalPrice(product.price, disc);
  const badge     = getBadge(product);
  const inWish    = isInWishlist(product.id);

  const getCatSlug = (cat) =>
    typeof cat === "string" ? cat : cat?.slug || cat?.name || "";

  return (
    <div style={s.card}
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
    >
      {/* ── Badge ── */}
      {badge && (
        <span style={{ ...s.badge, ...BADGE_COLORS[badge.type] }}>
          {badge.text}
        </span>
      )}

      {/* ── Wishlist Button ── */}
      <button
        onClick={() => toggleWishlist(product)}
        style={{ ...s.wishBtn, color: inWish ? "#ff6584" : "#9ca3af" }}
        aria-label={inWish ? "Remove from wishlist" : "Add to wishlist"}
        title={inWish ? "Remove from wishlist" : "Add to wishlist"}
      >
        {inWish ? "❤️" : "🤍"}
      </button>

      {/* ── Product Image ── */}
      <Link to={`/products/${product.id}`} style={s.imgLink}>
        <div style={s.imgWrap}>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={s.img}
            loading="lazy"
          />

          {/* Quick actions overlay on hover */}
          <div style={s.overlay} className="prod-overlay">
            <button
              style={s.qaBtn}
              onClick={(e) => { e.preventDefault(); addToCart(product); }}
            >
              🛒 Add to Cart
            </button>
            <Link
              to={`/products/${product.id}`}
              style={{ ...s.qaBtn, background: "rgba(255,255,255,0.15)" }}
            >
              👁 View Details
            </Link>
          </div>
        </div>
      </Link>

      {/* ── Card Body ── */}
      <div style={s.body}>
        {/* Category */}
        <div style={s.category}>
          {getCatSlug(product.category).replace(/-/g, " ")}
        </div>

        {/* Product Name — links to details page */}
        <Link to={`/products/${product.id}`} style={s.nameLink}>
          <div style={s.name}>{product.title}</div>
        </Link>

        {/* Brand */}
        {product.brand && (
          <div style={s.brand}>by {product.brand}</div>
        )}

        {/* Star Rating */}
        <StarRating rating={product.rating} />

        {/* Price Row */}
        <div style={s.priceRow}>
          <span style={s.priceNow}>${product.price}</span>
          {origPrice && (
            <span style={s.priceWas}>${origPrice}</span>
          )}
          {disc > 0 && (
            <span style={s.disc}>-{disc}%</span>
          )}
        </div>

        {/* Stock Status */}
        <div style={{
          ...s.stock,
          color: product.stock > 10 ? "#00c853" : product.stock > 0 ? "#ff9f43" : "#ff6584"
        }}>
          {product.stock > 10
            ? "✓ In Stock"
            : product.stock > 0
            ? `⚠ Only ${product.stock} left`
            : "✕ Out of Stock"}
        </div>

        {/* Add to Cart Button */}
        <button
          style={{
            ...s.atcBtn,
            background: product.stock === 0 ? "#94a3b8" : "#6c63ff",
            cursor: product.stock === 0 ? "not-allowed" : "pointer",
          }}
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
          aria-label={`Add ${product.title} to cart`}
        >
          {product.stock === 0 ? "Out of Stock" : "🛒 Add to Cart"}
        </button>
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";

// ── Styles ─────────────────────────────────────────
const s = {
  card: {
    background: "var(--card)", borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    border: "2px solid transparent", overflow: "hidden",
    display: "flex", flexDirection: "column",
    position: "relative", transition: "all 0.25s ease",
  },
  badge: {
    position: "absolute", top: "10px", left: "10px", zIndex: 2,
    fontSize: ".62rem", fontWeight: 700, padding: "3px 8px", borderRadius: "4px",
  },
  wishBtn: {
    position: "absolute", top: "10px", right: "10px", zIndex: 2,
    background: "rgba(255,255,255,0.9)", border: "none",
    width: "34px", height: "34px", borderRadius: "50%",
    fontSize: "1rem", cursor: "pointer", transition: "transform .2s",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  imgLink: { textDecoration: "none", display: "block" },
  imgWrap: {
    height: "190px", background: "#f8fafc",
    display: "flex", alignItems: "center", justifyContent: "center",
    overflow: "hidden", padding: "16px", position: "relative",
  },
  img: {
    maxHeight: "160px", maxWidth: "100%",
    objectFit: "contain", transition: "transform .3s",
  },
  overlay: {
    position: "absolute", bottom: 0, left: 0, right: 0,
    background: "rgba(26,26,46,0.85)", display: "flex",
    flexDirection: "column", gap: "6px", padding: "10px",
    opacity: 0, transition: "opacity .25s",
  },
  qaBtn: {
    background: "#6c63ff", color: "#fff", border: "none",
    borderRadius: "6px", padding: "7px", fontSize: ".76rem",
    fontWeight: 600, cursor: "pointer", textAlign: "center",
    textDecoration: "none", transition: "background .2s",
  },
  body: {
    padding: "14px", flex: 1,
    display: "flex", flexDirection: "column", gap: "5px",
  },
  category: {
    fontSize: ".68rem", color: "#6c63ff",
    fontWeight: 600, textTransform: "uppercase", letterSpacing: ".5px",
  },
  nameLink: { textDecoration: "none" },
  name: {
    fontSize: ".88rem", fontWeight: 600, color: "var(--dark)",
    lineHeight: 1.3,
    display: "-webkit-box", WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical", overflow: "hidden",
  },
  brand:    { fontSize: ".72rem", color: "var(--muted)" },
  stars:    { display: "flex", alignItems: "center", gap: "2px" },
  ratingNum:{ fontSize: ".7rem", color: "var(--muted)", marginLeft: "3px" },
  priceRow: { display: "flex", alignItems: "baseline", gap: "6px", flexWrap: "wrap" },
  priceNow: { fontSize: "1.1rem", fontWeight: 700, color: "var(--dark)" },
  priceWas: { fontSize: ".76rem", color: "var(--muted)", textDecoration: "line-through" },
  disc:     { fontSize: ".74rem", color: "#00c853", fontWeight: 600 },
  stock:    { fontSize: ".72rem", fontWeight: 600 },
  atcBtn: {
    marginTop: "auto", color: "#fff", border: "none",
    borderRadius: "8px", padding: "10px", fontSize: ".85rem",
    fontWeight: 600, width: "100%", transition: "all .2s",
  },
};

export default ProductCard;