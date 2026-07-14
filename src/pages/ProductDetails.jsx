
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useCart }     from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast }    from "../components/Toast";
import ProductCard     from "../components/ProductCard";
import { SkeletonGrid } from "../components/SkeletonCard";
import { getProductById, getProducts } from "../services/api";

const ProductDetails = () => {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { addToCart }          = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast }          = useToast();

  const [product,  setProduct]  = useState(null);
  const [related,  setRelated]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);
  const [selImg,   setSelImg]   = useState(0);  // selected image index
  const [qty,      setQty]      = useState(1);
  const [activeTab,setActiveTab]= useState("desc"); // desc | reviews

  // ── Fetch product ─────────────────────────────
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      setSelImg(0);
      setQty(1);
      try {
        const data = await getProductById(id);
        setProduct(data);
        // Fetch related products
        const all = await getProducts(30, 0);
        setRelated(
          all.products
            .filter(p => p.id !== data.id && p.category === data.category)
            .slice(0, 4)
        );
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return (
    <div style={{ padding: "40px 24px" }}>
      <div style={s.skelDetail}>
        <div style={{ ...s.skelImg, height: "400px" }} className="skeleton" />
        <div style={s.skelInfo}>
          {[80, 60, 40, 50, 30].map((w, i) => (
            <div key={i} style={{ ...s.skelLine, width: `${w}%`, height: i === 0 ? "28px" : "14px" }} className="skeleton" />
          ))}
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div style={s.errorWrap}>
      <div style={s.errorIcon}>⚠️</div>
      <h2 style={s.errorTitle}>Product not found</h2>
      <p style={s.errorSub}>{error}</p>
      <button style={s.backBtn} onClick={() => navigate("/products")}>
        ← Back to Products
      </button>
    </div>
  );

  if (!product) return null;

  const disc      = Math.round(product.discountPercentage || 0);
  const origPrice = disc > 0
    ? (product.price / (1 - disc / 100)).toFixed(2)
    : null;
  const inWish    = isInWishlist(product.id);
  const images    = product.images?.length ? product.images : [product.thumbnail];

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    showToast(`✅ ${product.title.slice(0, 24)}... added to cart!`, "success");
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/checkout");
  };

  return (
    <div style={s.page}>

      {/* ── Breadcrumb ── */}
      <nav style={s.breadcrumb}>
        <Link to="/"        style={s.crumb}>Home</Link> /
        <Link to="/products"style={s.crumb}> Products</Link> /
        <span style={s.crumbActive}> {product.title.slice(0, 30)}...</span>
      </nav>

      {/* ══════════════════════════════════════
          MAIN PRODUCT SECTION
      ══════════════════════════════════════ */}
      <div style={s.main}>

        {/* ── Image Gallery ── */}
        <div style={s.gallery}>
          {/* Main image */}
          <div style={s.mainImgWrap}>
            <img
              src={images[selImg]}
              alt={product.title}
              style={s.mainImg}
            />
            {disc > 0 && (
              <span style={s.discBadge}>-{disc}% OFF</span>
            )}
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div style={s.thumbRow}>
              {images.map((img, i) => (
                <button
                  key={i}
                  style={{
                    ...s.thumb,
                    borderColor: selImg === i ? "#6c63ff" : "var(--border)",
                  }}
                  onClick={() => setSelImg(i)}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img} alt={`View ${i+1}`} style={s.thumbImg} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Product Info ── */}
        <div style={s.info}>

          {/* Category + Brand */}
          <div style={s.topMeta}>
            <span style={s.catTag}>
              {typeof product.category === "string"
                ? product.category.replace(/-/g, " ")
                : product.category?.name || ""}
            </span>
            {product.brand && (
              <span style={s.brandTag}>by {product.brand}</span>
            )}
          </div>

          {/* Title */}
          <h1 style={s.title}>{product.title}</h1>

          {/* Rating */}
          <div style={s.ratingRow}>
            <div style={s.stars}>
              {[1,2,3,4,5].map(star => (
                <span
                  key={star}
                  style={{ color: star <= Math.round(product.rating) ? "#f59e0b" : "#d1d5db", fontSize: "1.1rem" }}
                >★</span>
              ))}
            </div>
            <span style={s.ratingNum}>{product.rating} / 5</span>
            <span style={s.reviewCount}>({product.reviews?.length || 0} reviews)</span>
          </div>

          {/* Price */}
          <div style={s.priceBlock}>
            <span style={s.priceNow}>${product.price}</span>
            {origPrice && <span style={s.priceWas}>${origPrice}</span>}
            {disc > 0 && <span style={s.discLabel}>Save {disc}%</span>}
          </div>

          {/* Stock */}
          <div style={{
            ...s.stock,
            color: product.stock > 10 ? "#00c853" : product.stock > 0 ? "#ff9f43" : "#ff6584"
          }}>
            {product.stock > 10
              ? `✓ In Stock (${product.stock} available)`
              : product.stock > 0
              ? `⚠ Only ${product.stock} left in stock!`
              : "✕ Out of Stock"}
          </div>

          {/* Short description */}
          <p style={s.shortDesc}>{product.description}</p>

          {/* Quantity selector */}
          <div style={s.qtyBlock}>
            <span style={s.qtyLabel}>Quantity:</span>
            <div style={s.qtyControls}>
              <button
                style={s.qtyBtn}
                onClick={() => setQty(q => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >−</button>
              <span style={s.qtyNum}>{qty}</span>
              <button
                style={s.qtyBtn}
                onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
              >+</button>
            </div>
            <span style={s.qtyTotal}>= ${(product.price * qty).toFixed(2)}</span>
          </div>

          {/* Action buttons */}
          <div style={s.actionBtns}>
            <button
              style={{ ...s.atcBtn, opacity: product.stock === 0 ? .6 : 1 }}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              🛒 Add to Cart
            </button>
            <button
              style={{ ...s.buyBtn, opacity: product.stock === 0 ? .6 : 1 }}
              onClick={handleBuyNow}
              disabled={product.stock === 0}
            >
              ⚡ Buy Now
            </button>
          </div>

          {/* Wishlist */}
          <button
            style={{ ...s.wishBtn, color: inWish ? "#ff6584" : "var(--muted)" }}
            onClick={() => {
              toggleWishlist(product);
              showToast(inWish ? "💔 Removed from wishlist" : "❤️ Added to wishlist!", inWish ? "info" : "success");
            }}
          >
            {inWish ? "❤️ Remove from Wishlist" : "🤍 Add to Wishlist"}
          </button>

          {/* Product highlights */}
          <div style={s.highlights}>
            {["🚚 Free delivery on orders over $50",
              "↩️ Easy 30-day return policy",
              "🔒 Secure & encrypted payment",
              "⭐ Genuine product guarantee"].map(h => (
              <div key={h} style={s.highlight}>{h}</div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          TABS: Description | Reviews
      ══════════════════════════════════════ */}
      <div style={s.tabs}>
        {[
          { key: "desc",    label: "📋 Description"                        },
          { key: "reviews", label: `💬 Reviews (${product.reviews?.length || 0})` },
        ].map(tab => (
          <button
            key={tab.key}
            style={{
              ...s.tabBtn,
              borderBottomColor: activeTab === tab.key ? "#6c63ff" : "transparent",
              color: activeTab === tab.key ? "#6c63ff" : "var(--muted)",
              fontWeight: activeTab === tab.key ? 700 : 400,
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={s.tabContent}>
        {/* Description tab */}
        {activeTab === "desc" && (
          <div style={s.descBlock}>
            <p style={s.descText}>{product.description}</p>
            <div style={s.specGrid}>
              {[
                { label: "Brand",    val: product.brand },
                { label: "Category", val: typeof product.category === "string" ? product.category : product.category?.name },
                { label: "SKU",      val: product.sku || `SKU-${product.id}` },
                { label: "Stock",    val: product.stock },
                { label: "Weight",   val: product.weight ? `${product.weight}kg` : "N/A" },
                { label: "Rating",   val: `${product.rating} / 5` },
              ].filter(s => s.val).map(spec => (
                <div key={spec.label} style={s.specRow}>
                  <span style={s.specLabel}>{spec.label}</span>
                  <span style={s.specVal}>{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews tab */}
        {activeTab === "reviews" && (
          <div style={s.reviewsWrap}>
            {product.reviews?.length ? (
              product.reviews.map((r, i) => (
                <div key={i} style={s.reviewCard}>
                  <div style={s.revTop}>
                    <div style={{ ...s.revAvatar, background: ["#6c63ff","#ff6584","#00c853","#ff9f43"][i % 4] }}>
                      {r.reviewerName?.[0] || "U"}
                    </div>
                    <div>
                      <div style={s.revName}>{r.reviewerName || "Anonymous"}</div>
                      <div style={{ color: "#f59e0b" }}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
                      <div style={s.revDate}>{r.date ? new Date(r.date).toLocaleDateString() : "Recently"}</div>
                    </div>
                  </div>
                  <p style={s.revText}>{r.comment}</p>
                </div>
              ))
            ) : (
              <div style={s.noReviews}>
                <div style={{ fontSize: "2.5rem", marginBottom: "10px" }}>💬</div>
                <p>No reviews yet. Be the first to review!</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Related Products ── */}
      {related.length > 0 && (
        <section style={s.relatedSection}>
          <div className="sec-header">
            <div className="sec-title">🔗 Related <span>Products</span></div>
          </div>
          <div className="prod-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

const s = {
  page:          { padding: "24px", maxWidth: "1280px", margin: "0 auto" },
  breadcrumb:    { fontSize: ".82rem", color: "var(--muted)", marginBottom: "24px", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" },
  crumb:         { color: "#6c63ff", textDecoration: "none" },
  crumbActive:   { color: "var(--muted)" },

  // Skeleton
  skelDetail:    { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" },
  skelImg:       { borderRadius: "12px" },
  skelInfo:      { display: "flex", flexDirection: "column", gap: "14px", paddingTop: "10px" },
  skelLine:      { borderRadius: "6px" },

  // Error
  errorWrap:     { textAlign: "center", padding: "80px 24px" },
  errorIcon:     { fontSize: "3rem", marginBottom: "14px" },
  errorTitle:    { fontSize: "1.4rem", fontWeight: 700, color: "var(--dark)", marginBottom: "8px" },
  errorSub:      { color: "var(--muted)", marginBottom: "20px" },
  backBtn:       { background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "11px 24px", fontSize: ".9rem", fontWeight: 600, cursor: "pointer" },

  // Main layout
  main:          { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "40px", alignItems: "start" },

  // Gallery
  gallery:       {},
  mainImgWrap:   { borderRadius: "14px", overflow: "hidden", background: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "360px", padding: "24px", position: "relative", marginBottom: "12px" },
  mainImg:       { maxHeight: "320px", maxWidth: "100%", objectFit: "contain" },
  discBadge:     { position: "absolute", top: "12px", left: "12px", background: "#ff6584", color: "#fff", fontSize: ".78rem", fontWeight: 700, padding: "4px 10px", borderRadius: "4px" },
  thumbRow:      { display: "flex", gap: "8px", flexWrap: "wrap" },
  thumb:         { width: "64px", height: "64px", border: "2px solid", borderRadius: "8px", overflow: "hidden", cursor: "pointer", background: "#f8fafc", padding: "4px", transition: "border-color .2s" },
  thumbImg:      { width: "100%", height: "100%", objectFit: "contain" },

  // Info panel
  info:          {},
  topMeta:       { display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px", flexWrap: "wrap" },
  catTag:        { background: "rgba(108,99,255,.12)", color: "#6c63ff", padding: "3px 10px", borderRadius: "20px", fontSize: ".72rem", fontWeight: 600, textTransform: "capitalize" },
  brandTag:      { fontSize: ".78rem", color: "var(--muted)" },
  title:         { fontSize: "1.6rem", fontWeight: 800, color: "var(--dark)", lineHeight: 1.3, marginBottom: "12px" },
  ratingRow:     { display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px", flexWrap: "wrap" },
  stars:         { display: "flex" },
  ratingNum:     { fontSize: ".88rem", fontWeight: 600, color: "var(--dark)" },
  reviewCount:   { fontSize: ".78rem", color: "var(--muted)" },
  priceBlock:    { display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "10px", flexWrap: "wrap" },
  priceNow:      { fontSize: "2rem", fontWeight: 800, color: "var(--dark)" },
  priceWas:      { fontSize: "1rem", color: "var(--muted)", textDecoration: "line-through" },
  discLabel:     { background: "#dcfce7", color: "#16a34a", padding: "3px 10px", borderRadius: "20px", fontSize: ".78rem", fontWeight: 700 },
  stock:         { fontSize: ".85rem", fontWeight: 600, marginBottom: "12px" },
  shortDesc:     { fontSize: ".88rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "18px", paddingBottom: "18px", borderBottom: "1px solid var(--border)" },

  // Quantity
  qtyBlock:      { display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px", flexWrap: "wrap" },
  qtyLabel:      { fontSize: ".88rem", fontWeight: 600, color: "var(--dark)" },
  qtyControls:   { display: "flex", alignItems: "center", gap: "10px", background: "var(--bg)", borderRadius: "8px", padding: "4px 8px", border: "1px solid var(--border)" },
  qtyBtn:        { width: "30px", height: "30px", borderRadius: "50%", border: "1px solid var(--border)", background: "var(--card)", color: "var(--dark)", fontSize: "1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 },
  qtyNum:        { fontSize: "1rem", fontWeight: 700, color: "var(--dark)", minWidth: "28px", textAlign: "center" },
  qtyTotal:      { fontSize: ".9rem", color: "#6c63ff", fontWeight: 700 },

  // Buttons
  actionBtns:    { display: "flex", gap: "12px", marginBottom: "14px", flexWrap: "wrap" },
  atcBtn:        { flex: 1, background: "#6c63ff", color: "#fff", border: "none", borderRadius: "10px", padding: "13px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer", transition: "all .2s", minWidth: "140px" },
  buyBtn:        { flex: 1, background: "#ff6584", color: "#fff", border: "none", borderRadius: "10px", padding: "13px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer", transition: "all .2s", minWidth: "140px" },
  wishBtn:       { background: "transparent", border: "1px solid var(--border)", borderRadius: "8px", padding: "10px 18px", fontSize: ".85rem", fontWeight: 600, cursor: "pointer", width: "100%", marginBottom: "18px" },
  highlights:    { display: "flex", flexDirection: "column", gap: "8px", background: "var(--bg)", borderRadius: "10px", padding: "14px" },
  highlight:     { fontSize: ".8rem", color: "var(--muted)" },

  // Tabs
  tabs:          { display: "flex", borderBottom: "2px solid var(--border)", marginBottom: "24px", gap: "4px" },
  tabBtn:        { padding: "12px 20px", border: "none", borderBottom: "3px solid transparent", background: "transparent", fontSize: ".9rem", cursor: "pointer", transition: "all .2s" },
  tabContent:    { marginBottom: "40px" },

  // Description
  descBlock:     {},
  descText:      { fontSize: ".9rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "24px" },
  specGrid:      { background: "var(--bg)", borderRadius: "10px", overflow: "hidden" },
  specRow:       { display: "flex", padding: "10px 16px", borderBottom: "1px solid var(--border)" },
  specLabel:     { fontSize: ".85rem", fontWeight: 600, color: "var(--dark)", width: "140px", flexShrink: 0 },
  specVal:       { fontSize: ".85rem", color: "var(--muted)", textTransform: "capitalize" },

  // Reviews
  reviewsWrap:   { display: "flex", flexDirection: "column", gap: "14px" },
  reviewCard:    { background: "var(--card)", borderRadius: "10px", padding: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  revTop:        { display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" },
  revAvatar:     { width: "40px", height: "40px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, flexShrink: 0 },
  revName:       { fontWeight: 600, fontSize: ".88rem", color: "var(--dark)" },
  revDate:       { fontSize: ".7rem", color: "var(--muted)" },
  revText:       { fontSize: ".85rem", color: "var(--muted)", lineHeight: 1.6 },
  noReviews:     { textAlign: "center", padding: "40px", color: "var(--muted)" },

  // Related
  relatedSection:{ padding: "20px 0 40px" },
};

export default ProductDetails;