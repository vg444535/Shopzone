// ═══════════════════════════════════════════════════
// src/components/ReviewCard.jsx
// PURPOSE: Customer review card for Home page
// ═══════════════════════════════════════════════════

const AVATAR_COLORS = [
  "#6c63ff","#ff6584","#00c853",
  "#ff9f43","#0ea5e9","#8b5cf6",
];

const ReviewCard = ({ review, index }) => {
  const avatarColor = AVATAR_COLORS[index % AVATAR_COLORS.length];

  return (
    <div style={s.card}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {/* Reviewer info */}
      <div style={s.top}>
        <div style={{ ...s.avatar, background: avatarColor }}>
          {review.name[0]}
        </div>
        <div>
          <div style={s.name}>{review.name}</div>
          <div style={s.stars}>
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </div>
          <div style={s.date}>{review.date}</div>
        </div>
      </div>

      {/* Review text */}
      <p style={s.text}>"{review.text}"</p>

      {/* Product purchased */}
      <div style={s.product}>✔ Purchased: {review.product}</div>
      <div style={s.verified}>✔ Verified Purchase</div>
    </div>
  );
};

// ── Static review data ──────────────────────────────
export const REVIEWS = [
  { name:"Sophia R.",  rating:5, text:"Absolutely love the quality! Fast shipping and great packaging. Will definitely order again.", product:"Wireless Headphones", date:"2 days ago" },
  { name:"James T.",   rating:5, text:"Best online store I've used. Great prices, huge selection, and super responsive support!",    product:"Running Shoes",      date:"1 week ago" },
  { name:"Priya K.",   rating:4, text:"Really happy with my purchase. Product matches exactly what was shown. Delivery was quick.",  product:"Silk Dress",         date:"3 days ago" },
  { name:"Marcus L.",  rating:5, text:"Incredible value for money. Compared prices across 5 sites — this was the best deal!",       product:"JavaScript Book",    date:"5 days ago" },
  { name:"Aisha B.",   rating:5, text:"Love the new arrivals section. Found something unique every time I visit. Amazing!",          product:"Skincare Set",       date:"4 days ago" },
  { name:"David W.",   rating:4, text:"Smooth checkout and the order arrived a day earlier than expected. Very impressed.",          product:"Smart Watch",        date:"6 days ago" },
];

const s = {
  card: {
    background: "var(--card)", borderRadius: "12px",
    padding: "18px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    transition: "transform .2s",
  },
  top:    { display: "flex", alignItems: "flex-start", gap: "12px", marginBottom: "12px" },
  avatar: {
    width: "44px", height: "44px", borderRadius: "50%",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 700, fontSize: "1.1rem", color: "#fff", flexShrink: 0,
  },
  name:     { fontWeight: 600, fontSize: ".9rem", color: "var(--dark)" },
  stars:    { color: "#f59e0b", fontSize: ".82rem", margin: "2px 0" },
  date:     { fontSize: ".7rem", color: "var(--muted)" },
  text:     { fontSize: ".82rem", color: "var(--muted)", lineHeight: 1.6, fontStyle: "italic", marginBottom: "10px" },
  product:  { fontSize: ".72rem", color: "#6c63ff", fontWeight: 500 },
  verified: { fontSize: ".68rem", color: "#00c853", marginTop: "4px" },
};

export default ReviewCard;