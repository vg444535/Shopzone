// ═══════════════════════════════════════════════════
// src/components/CartPanel.jsx
// PURPOSE: Slide-in cart sidebar panel
// FEATURES: qty update, remove, totals, checkout link
// ═══════════════════════════════════════════════════

import { useCart }  from "../context/CartContext";
import { Link }     from "react-router-dom";

const CartPanel = ({ onClose }) => {
  const {
    cart, cartCount,
    subtotal, shipping, tax, grandTotal,
    increaseQty, decreaseQty,
    removeFromCart, clearCart,
  } = useCart();

  return (
    <>
      {/* ── Backdrop overlay ── */}
      <div style={s.overlay} onClick={onClose} aria-hidden="true" />

      {/* ── Slide-in panel ── */}
      <aside style={s.panel} role="dialog" aria-label="Shopping Cart">

        {/* Header */}
        <div style={s.header}>
          <h3 style={s.title}>🛒 My Cart ({cartCount} items)</h3>
          <div style={s.headerBtns}>
            {cart.length > 0 && (
              <button
                style={s.clearBtn}
                onClick={() => { clearCart(); }}
                aria-label="Clear cart"
              >
                🗑 Clear All
              </button>
            )}
            <button
              style={s.closeBtn}
              onClick={onClose}
              aria-label="Close cart"
            >
              ✕
            </button>
          </div>
        </div>

        {/* ── Cart Items ── */}
        <div style={s.itemsWrap}>
          {cart.length === 0 ? (

            // Empty state
            <div style={s.empty}>
              <div style={s.emptyIcon}>🛒</div>
              <h4 style={s.emptyTitle}>Your cart is empty!</h4>
              <p style={s.emptyText}>Add some products to get started</p>
              <button style={s.shopBtn} onClick={onClose}>
                Continue Shopping →
              </button>
            </div>

          ) : (

            // Cart items list
            cart.map((item) => (
              <div key={item.id} style={s.item}>
                {/* Product image */}
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  style={s.itemImg}
                  loading="lazy"
                />

                {/* Product info */}
                <div style={s.itemInfo}>
                  <div style={s.itemName}>{item.title}</div>
                  <div style={s.itemPrice}>
                    ${(item.price * item.qty).toFixed(2)}
                    <span style={s.itemUnit}> (${item.price} each)</span>
                  </div>

                  {/* Quantity controls */}
                  <div style={s.qtyRow}>
                    <button
                      style={s.qtyBtn}
                      onClick={() => decreaseQty(item.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span style={s.qtyNum}>{item.qty}</span>
                    <button
                      style={s.qtyBtn}
                      onClick={() => increaseQty(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                    <button
                      style={s.removeBtn}
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.title}`}
                    >
                      🗑 Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ── Footer: Totals + Checkout ── */}
        {cart.length > 0 && (
          <div style={s.footer}>

            {/* Price breakdown */}
            <div style={s.totals}>
              <div style={s.totalRow}>
                <span style={s.totalLabel}>Subtotal</span>
                <span style={s.totalVal}>${subtotal.toFixed(2)}</span>
              </div>
              <div style={s.totalRow}>
                <span style={s.totalLabel}>Shipping</span>
                <span style={{ ...s.totalVal, color: shipping === 0 ? "#00c853" : "inherit" }}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div style={s.totalRow}>
                <span style={s.totalLabel}>Tax (8%)</span>
                <span style={s.totalVal}>${tax.toFixed(2)}</span>
              </div>
              <div style={{ ...s.totalRow, ...s.grandRow }}>
                <span style={s.grandLabel}>Grand Total</span>
                <span style={s.grandAmount}>${grandTotal.toFixed(2)}</span>
              </div>

              {/* Free shipping notice */}
              {subtotal < 50 && (
                <p style={s.freeShip}>
                  Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!
                </p>
              )}
            </div>

            {/* Checkout button */}
            <Link to="/checkout" style={s.checkoutBtn} onClick={onClose}>
              Proceed to Checkout →
            </Link>

            {/* Continue shopping */}
            <button style={s.continueBtn} onClick={onClose}>
              ← Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

const s = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.5)", zIndex: 2000,
  },
  panel: {
    position: "fixed", top: 0, right: 0, bottom: 0,
    width: "400px", maxWidth: "100%",
    background: "var(--card)", zIndex: 2001,
    display: "flex", flexDirection: "column",
    boxShadow: "-4px 0 30px rgba(0,0,0,0.25)",
    animation: "slidePanel .3s ease",
  },

  // Header
  header: {
    padding: "18px 20px",
    borderBottom: "1px solid var(--border)",
    display: "flex", alignItems: "center",
    justifyContent: "space-between",
  },
  title:   { fontSize: "1.05rem", fontWeight: 700, color: "var(--dark)" },
  headerBtns: { display: "flex", alignItems: "center", gap: "8px" },
  clearBtn: {
    background: "#fee2e2", color: "#dc2626",
    border: "none", borderRadius: "6px",
    padding: "5px 10px", fontSize: ".75rem",
    fontWeight: 600, cursor: "pointer",
  },
  closeBtn: {
    background: "transparent", border: "none",
    fontSize: "1.3rem", cursor: "pointer",
    color: "var(--muted)",
  },

  // Items
  itemsWrap: { flex: 1, overflowY: "auto", padding: "14px", display: "flex", flexDirection: "column", gap: "12px" },
  item: {
    background: "var(--bg)", borderRadius: "10px",
    padding: "12px", display: "flex", gap: "12px",
  },
  itemImg: {
    width: "64px", height: "64px", objectFit: "contain",
    borderRadius: "8px", background: "#fff", padding: "4px",
    flexShrink: 0,
  },
  itemInfo: { flex: 1 },
  itemName: {
    fontSize: ".82rem", fontWeight: 600,
    color: "var(--dark)", marginBottom: "4px",
    display: "-webkit-box", WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical", overflow: "hidden",
  },
  itemPrice: { fontSize: ".9rem", fontWeight: 700, color: "#6c63ff" },
  itemUnit:  { fontSize: ".72rem", color: "var(--muted)", fontWeight: 400 },
  qtyRow: { display: "flex", alignItems: "center", gap: "6px", marginTop: "8px", flexWrap: "wrap" },
  qtyBtn: {
    width: "26px", height: "26px", borderRadius: "50%",
    border: "1px solid var(--border)", background: "var(--card)",
    cursor: "pointer", fontSize: ".9rem", fontWeight: 700,
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "var(--dark)", transition: "all .2s",
  },
  qtyNum: { fontSize: ".85rem", fontWeight: 600, color: "var(--dark)", minWidth: "20px", textAlign: "center" },
  removeBtn: {
    background: "transparent", border: "none",
    color: "var(--muted)", cursor: "pointer",
    fontSize: ".75rem", padding: "2px 4px",
  },

  // Empty state
  empty: { textAlign: "center", padding: "40px 20px" },
  emptyIcon: { fontSize: "3.5rem", marginBottom: "12px" },
  emptyTitle: { fontSize: "1.1rem", fontWeight: 700, color: "var(--dark)", marginBottom: "6px" },
  emptyText: { fontSize: ".85rem", color: "var(--muted)", marginBottom: "16px" },
  shopBtn: {
    background: "#6c63ff", color: "#fff", border: "none",
    borderRadius: "8px", padding: "10px 22px",
    fontSize: ".88rem", fontWeight: 600, cursor: "pointer",
  },

  // Footer totals
  footer: { padding: "16px 20px", borderTop: "1px solid var(--border)" },
  totals: { marginBottom: "14px" },
  totalRow: { display: "flex", justifyContent: "space-between", marginBottom: "6px" },
  totalLabel: { fontSize: ".83rem", color: "var(--muted)" },
  totalVal:   { fontSize: ".83rem", fontWeight: 600, color: "var(--dark)" },
  grandRow:   { borderTop: "1px solid var(--border)", paddingTop: "8px", marginTop: "8px" },
  grandLabel: { fontSize: ".95rem", fontWeight: 700, color: "var(--dark)" },
  grandAmount:{ fontSize: "1.2rem", fontWeight: 800, color: "#6c63ff" },
  freeShip: {
    fontSize: ".72rem", color: "#ff9f43",
    textAlign: "center", marginTop: "6px",
  },

  // Buttons
  checkoutBtn: {
    display: "block", width: "100%",
    background: "#6c63ff", color: "#fff",
    textAlign: "center", textDecoration: "none",
    borderRadius: "8px", padding: "13px",
    fontSize: ".95rem", fontWeight: 700,
    marginBottom: "10px", transition: "background .2s",
  },
  continueBtn: {
    display: "block", width: "100%",
    background: "transparent", color: "var(--muted)",
    border: "1px solid var(--border)", borderRadius: "8px",
    padding: "10px", fontSize: ".85rem", cursor: "pointer",
  },
};

export default CartPanel;