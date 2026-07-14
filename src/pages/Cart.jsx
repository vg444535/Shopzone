
import { useState }    from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart }     from "../context/CartContext";
import { useToast }    from "../components/Toast";
import ProductCard     from "../components/ProductCard";
import useProducts     from "../hooks/useProducts";

// ── Valid coupon codes ─────────────────────────────
const COUPONS = {
  SAVE10:  { disc: 10, type: "percent", label: "10% off"     },
  FLAT20:  { disc: 20, type: "flat",    label: "$20 off"     },
  FIRST50: { disc: 50, type: "percent", label: "50% off (first order)" },
};

const Cart = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    cart, cartCount, subtotal, shipping, tax,
    increaseQty, decreaseQty, removeFromCart, clearCart,
  } = useCart();

  const [coupon,       setCoupon]       = useState("");
  const [appliedCoupon,setAppliedCoupon]= useState(null);
  const [couponError,  setCouponError]  = useState("");

  // Fetch suggested products
  const { products } = useProducts({ limit: 10 });
  const suggested    = products.slice(0, 4);

  // ── Coupon logic ──────────────────────────────
  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (!code) { setCouponError("Please enter a coupon code"); return; }
    if (COUPONS[code]) {
      setAppliedCoupon({ code, ...COUPONS[code] });
      setCouponError("");
      showToast(`🎉 Coupon "${code}" applied — ${COUPONS[code].label}!`, "success");
    } else {
      setCouponError("Invalid coupon code. Try: SAVE10, FLAT20, FIRST50");
      setAppliedCoupon(null);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCoupon("");
    showToast("Coupon removed", "info");
  };

  // ── Calculate discount ─────────────────────────
  const couponDisc = appliedCoupon
    ? appliedCoupon.type === "percent"
      ? (subtotal * appliedCoupon.disc) / 100
      : Math.min(appliedCoupon.disc, subtotal)
    : 0;

  const grandTotal = Math.max(0, subtotal + shipping + tax - couponDisc);

  // ── Empty cart ─────────────────────────────────
  if (cart.length === 0) return (
    <div style={s.emptyPage}>
      <div style={s.emptyIcon}>🛒</div>
      <h2 style={s.emptyTitle}>Your Cart is Empty</h2>
      <p style={s.emptySub}>Looks like you haven't added anything yet.</p>
      <button style={s.shopBtn} onClick={() => navigate("/products")}>
        Start Shopping →
      </button>

      {/* Suggested products */}
      {suggested.length > 0 && (
        <div style={s.sugSection}>
          <h3 style={s.sugTitle}>You might like these</h3>
          <div className="prod-grid">
            {suggested.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.pageHeader}>
        <h1 style={s.title}>🛒 Shopping Cart</h1>
        <span style={s.count}>{cartCount} items</span>
      </div>

      <div style={s.layout}>

        {/* ══════════════════════════════════════
            LEFT — Cart Items
        ══════════════════════════════════════ */}
        <div style={s.itemsCol}>

          {/* Clear cart button */}
          <div style={s.cartActions}>
            <Link to="/products" style={s.continueLink}>← Continue Shopping</Link>
            <button
              style={s.clearBtn}
              onClick={() => { clearCart(); showToast("🗑 Cart cleared", "info"); }}
            >
              🗑 Clear Cart
            </button>
          </div>

          {/* Cart item list */}
          {cart.map(item => (
            <div key={item.id} style={s.cartItem}>

              {/* Product image */}
              <Link to={`/products/${item.id}`}>
                <img src={item.thumbnail} alt={item.title} style={s.itemImg} />
              </Link>

              {/* Info */}
              <div style={s.itemInfo}>
                <Link to={`/products/${item.id}`} style={s.itemName}>
                  {item.title}
                </Link>
                {item.brand && (
                  <div style={s.itemBrand}>by {item.brand}</div>
                )}
                <div style={s.itemCat}>
                  {typeof item.category === "string" ? item.category : item.category?.name || ""}
                </div>
              </div>

              {/* Qty controls */}
              <div style={s.qtyControls}>
                <button
                  style={s.qtyBtn}
                  onClick={() => decreaseQty(item.id)}
                  aria-label="Decrease"
                >−</button>
                <span style={s.qtyNum}>{item.qty}</span>
                <button
                  style={s.qtyBtn}
                  onClick={() => increaseQty(item.id)}
                  aria-label="Increase"
                >+</button>
              </div>

              {/* Price */}
              <div style={s.itemPriceCol}>
                <div style={s.itemTotal}>${(item.price * item.qty).toFixed(2)}</div>
                <div style={s.itemUnit}>${item.price} each</div>
              </div>

              {/* Remove */}
              <button
                style={s.removeBtn}
                onClick={() => {
                  removeFromCart(item.id);
                  showToast("🗑 Item removed", "info");
                }}
                aria-label={`Remove ${item.title}`}
              >✕</button>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════════════
            RIGHT — Order Summary
        ══════════════════════════════════════ */}
        <div style={s.summaryCol}>
          <div style={s.summaryCard}>
            <h3 style={s.summaryTitle}>Order Summary</h3>

            {/* Price rows */}
            <div style={s.priceRows}>
              <div style={s.priceRow}>
                <span style={s.priceLabel}>Subtotal ({cartCount} items)</span>
                <span style={s.priceVal}>${subtotal.toFixed(2)}</span>
              </div>
              <div style={s.priceRow}>
                <span style={s.priceLabel}>Shipping</span>
                <span style={{ ...s.priceVal, color: shipping === 0 ? "#00c853" : "inherit" }}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div style={s.priceRow}>
                <span style={s.priceLabel}>Tax (8%)</span>
                <span style={s.priceVal}>${tax.toFixed(2)}</span>
              </div>
              {couponDisc > 0 && (
                <div style={s.priceRow}>
                  <span style={{ ...s.priceLabel, color: "#00c853" }}>
                    Coupon ({appliedCoupon.code})
                  </span>
                  <span style={{ ...s.priceVal, color: "#00c853" }}>
                    -${couponDisc.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Free shipping nudge */}
            {subtotal < 50 && (
              <div style={s.freeShipNudge}>
                🚚 Add <strong>${(50 - subtotal).toFixed(2)}</strong> more for FREE shipping!
                <div style={s.freeShipBar}>
                  <div style={{ ...s.freeShipFill, width: `${Math.min(100,(subtotal/50)*100)}%` }} />
                </div>
              </div>
            )}

            {/* Grand total */}
            <div style={s.grandRow}>
              <span style={s.grandLabel}>Grand Total</span>
              <span style={s.grandAmount}>${grandTotal.toFixed(2)}</span>
            </div>

            {/* Coupon code */}
            <div style={s.couponSection}>
              <h4 style={s.couponTitle}>🏷 Have a coupon?</h4>
              {appliedCoupon ? (
                <div style={s.appliedCoupon}>
                  <span>✅ {appliedCoupon.code} — {appliedCoupon.label}</span>
                  <button style={s.removeCouponBtn} onClick={removeCoupon}>✕</button>
                </div>
              ) : (
                <>
                  <div style={s.couponInput}>
                    <input
                      type="text"
                      value={coupon}
                      onChange={e => setCoupon(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code..."
                      style={s.couponField}
                      onKeyDown={e => e.key === "Enter" && applyCoupon()}
                    />
                    <button style={s.couponBtn} onClick={applyCoupon}>Apply</button>
                  </div>
                  {couponError && <p style={s.couponError}>{couponError}</p>}
                  <p style={s.couponHint}>Try: SAVE10 · FLAT20 · FIRST50</p>
                </>
              )}
            </div>

            {/* Checkout button */}
            <button
              style={s.checkoutBtn}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout →
            </button>

            {/* Secure badge */}
            <div style={s.secureBadge}>
              🔒 Secure SSL Encrypted Payment
            </div>

            {/* Payment icons */}
            <div style={s.payIcons}>
              {["💳 Visa","💳 Mastercard","📱 UPI","💵 COD"].map(p => (
                <span key={p} style={s.payIcon}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── You might also like ── */}
      {suggested.length > 0 && (
        <section style={s.sugSection}>
          <div className="sec-header">
            <div className="sec-title">💡 You Might Also <span>Like</span></div>
          </div>
          <div className="prod-grid">
            {suggested.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

const s = {
  // Empty state
  emptyPage:     { textAlign: "center", padding: "60px 24px" },
  emptyIcon:     { fontSize: "4rem", marginBottom: "16px" },
  emptyTitle:    { fontSize: "1.5rem", fontWeight: 700, color: "var(--dark)", marginBottom: "8px" },
  emptySub:      { fontSize: ".9rem", color: "var(--muted)", marginBottom: "24px" },
  shopBtn:       { background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 28px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer" },

  // Page
  page:          { padding: "24px", maxWidth: "1280px", margin: "0 auto" },
  pageHeader:    { display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" },
  title:         { fontSize: "1.6rem", fontWeight: 800, color: "var(--dark)" },
  count:         { background: "#6c63ff", color: "#fff", padding: "3px 12px", borderRadius: "20px", fontSize: ".82rem", fontWeight: 600 },
  layout:        { display: "grid", gridTemplateColumns: "1fr 360px", gap: "24px", alignItems: "start" },

  // Items column
  itemsCol:      {},
  cartActions:   { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
  continueLink:  { color: "#6c63ff", textDecoration: "none", fontSize: ".85rem", fontWeight: 600 },
  clearBtn:      { background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "7px", padding: "8px 14px", fontSize: ".8rem", fontWeight: 600, cursor: "pointer" },

  // Cart item row
  cartItem:      { background: "var(--card)", borderRadius: "12px", padding: "16px", display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", flexWrap: "wrap" },
  itemImg:       { width: "80px", height: "80px", objectFit: "contain", borderRadius: "8px", background: "#f8fafc", padding: "6px", flexShrink: 0 },
  itemInfo:      { flex: 1, minWidth: "140px" },
  itemName:      { fontSize: ".88rem", fontWeight: 600, color: "var(--dark)", textDecoration: "none", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: 1.3, marginBottom: "4px" },
  itemBrand:     { fontSize: ".72rem", color: "var(--muted)" },
  itemCat:       { fontSize: ".7rem", color: "#6c63ff", textTransform: "capitalize", marginTop: "2px" },
  qtyControls:   { display: "flex", alignItems: "center", gap: "8px", background: "var(--bg)", borderRadius: "8px", padding: "4px 8px" },
  qtyBtn:        { width: "28px", height: "28px", borderRadius: "50%", border: "1px solid var(--border)", background: "var(--card)", color: "var(--dark)", fontSize: "1rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 },
  qtyNum:        { fontSize: ".9rem", fontWeight: 700, color: "var(--dark)", minWidth: "22px", textAlign: "center" },
  itemPriceCol:  { textAlign: "right", minWidth: "80px" },
  itemTotal:     { fontSize: "1rem", fontWeight: 700, color: "#6c63ff" },
  itemUnit:      { fontSize: ".72rem", color: "var(--muted)" },
  removeBtn:     { background: "#fee2e2", border: "none", color: "#dc2626", width: "28px", height: "28px", borderRadius: "50%", cursor: "pointer", fontSize: ".9rem", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },

  // Summary column
  summaryCol:    {},
  summaryCard:   { background: "var(--card)", borderRadius: "12px", padding: "22px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", position: "sticky", top: "80px" },
  summaryTitle:  { fontSize: "1.1rem", fontWeight: 700, color: "var(--dark)", marginBottom: "18px", paddingBottom: "14px", borderBottom: "1px solid var(--border)" },
  priceRows:     { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "14px" },
  priceRow:      { display: "flex", justifyContent: "space-between" },
  priceLabel:    { fontSize: ".85rem", color: "var(--muted)" },
  priceVal:      { fontSize: ".85rem", fontWeight: 600, color: "var(--dark)" },

  // Free shipping nudge
  freeShipNudge: { background: "rgba(108,99,255,.08)", borderRadius: "8px", padding: "10px 12px", fontSize: ".78rem", color: "var(--muted)", marginBottom: "14px" },
  freeShipBar:   { background: "var(--border)", borderRadius: "4px", height: "5px", marginTop: "8px", overflow: "hidden" },
  freeShipFill:  { background: "#6c63ff", height: "100%", borderRadius: "4px", transition: "width .5s" },

  // Grand total
  grandRow:      { display: "flex", justifyContent: "space-between", borderTop: "2px solid var(--border)", paddingTop: "14px", marginBottom: "18px" },
  grandLabel:    { fontSize: "1rem", fontWeight: 700, color: "var(--dark)" },
  grandAmount:   { fontSize: "1.3rem", fontWeight: 800, color: "#6c63ff" },

  // Coupon
  couponSection: { borderTop: "1px solid var(--border)", paddingTop: "16px", marginBottom: "16px" },
  couponTitle:   { fontSize: ".85rem", fontWeight: 700, color: "var(--dark)", marginBottom: "10px" },
  couponInput:   { display: "flex", gap: "8px" },
  couponField:   { flex: 1, padding: "9px 12px", borderRadius: "7px", border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--dark)", fontSize: ".83rem" },
  couponBtn:     { background: "#6c63ff", color: "#fff", border: "none", borderRadius: "7px", padding: "0 16px", fontSize: ".82rem", fontWeight: 600, cursor: "pointer" },
  couponError:   { fontSize: ".75rem", color: "#ff6584", marginTop: "6px" },
  couponHint:    { fontSize: ".72rem", color: "var(--muted)", marginTop: "6px" },
  appliedCoupon: { background: "rgba(0,200,83,.1)", border: "1px solid rgba(0,200,83,.3)", borderRadius: "7px", padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: ".82rem", color: "#00c853" },
  removeCouponBtn:{ background: "transparent", border: "none", color: "#00c853", cursor: "pointer", fontSize: ".9rem" },

  // Checkout
  checkoutBtn:   { width: "100%", background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "13px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer", marginBottom: "12px" },
  secureBadge:   { textAlign: "center", fontSize: ".75rem", color: "var(--muted)", marginBottom: "12px" },
  payIcons:      { display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" },
  payIcon:       { fontSize: ".7rem", color: "var(--muted)", background: "var(--bg)", padding: "4px 8px", borderRadius: "4px" },

  // Suggested
  sugSection:    { marginTop: "40px" },
};

export default Cart;