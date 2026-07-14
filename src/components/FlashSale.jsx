// ═══════════════════════════════════════════════════
// src/components/Newsletter.jsx
// PURPOSE: Email subscription section on Home page
// ═══════════════════════════════════════════════════

import { useState } from "react";
import { useToast } from "./Toast";

const Newsletter = () => {
  const [email, setEmail]     = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast }         = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!email.trim()) {
      showToast("Please enter your email address", "warning");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      showToast("Please enter a valid email address", "error");
      return;
    }

    // Simulate API call
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);

    showToast("🎉 Subscribed! Welcome to ShopZone family!", "success");
    setEmail("");
  };

  return (
    <section style={s.wrap}>
      {/* Background decoration */}
      <div style={s.shape} />

      <div style={s.content}>
        <div style={s.icon}>📬</div>
        <h2 style={s.title}>Get Exclusive Deals</h2>
        <p style={s.sub}>
          Subscribe to our newsletter and never miss a sale,
          new arrival, or exclusive offer.
        </p>

        {/* Email form */}
        <form onSubmit={handleSubmit} style={s.form}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address..."
            style={s.input}
            aria-label="Email address"
            disabled={loading}
          />
          <button
            type="submit"
            style={{ ...s.btn, opacity: loading ? .7 : 1 }}
            disabled={loading}
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        {/* Trust badges */}
        <div style={s.trust}>
          {["🔒 No spam, ever", "✓ Unsubscribe anytime", "🎁 Exclusive deals only"].map((t) => (
            <span key={t} style={s.trustItem}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const s = {
  wrap: {
    background: "linear-gradient(135deg,#1a1a2e,#16213e)",
    margin: "0 24px 40px", borderRadius: "16px",
    padding: "52px 24px", position: "relative",
    overflow: "hidden", textAlign: "center",
  },
  shape: {
    position: "absolute", width: "300px", height: "300px",
    background: "radial-gradient(circle,rgba(108,99,255,.2),transparent 70%)",
    right: "-60px", top: "-60px", pointerEvents: "none",
  },
  content:   { position: "relative", zIndex: 1 },
  icon:      { fontSize: "2.5rem", marginBottom: "10px" },
  title:     { fontSize: "1.7rem", fontWeight: 800, color: "#fff", marginBottom: "8px" },
  sub:       { color: "rgba(255,255,255,.7)", fontSize: ".9rem", marginBottom: "24px", maxWidth: "440px", margin: "0 auto 24px" },
  form:      { display: "flex", maxWidth: "440px", margin: "0 auto 16px", gap: "10px", flexWrap: "wrap", justifyContent: "center" },
  input: {
    flex: 1, minWidth: "220px", padding: "12px 16px",
    borderRadius: "8px", border: "1px solid rgba(255,255,255,.2)",
    background: "rgba(255,255,255,.08)", color: "#fff",
    fontSize: ".9rem", outline: "none",
  },
  btn: {
    background: "#6c63ff", color: "#fff", padding: "12px 24px",
    borderRadius: "8px", border: "none", fontWeight: 700,
    fontSize: ".9rem", cursor: "pointer", transition: "background .2s",
    whiteSpace: "nowrap",
  },
  trust:     { display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "14px" },
  trustItem: { fontSize: ".75rem", color: "rgba(255,255,255,.55)" },
};

export default Newsletter;