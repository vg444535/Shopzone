// ═══════════════════════════════════════════════════
// src/components/SkeletonCard.jsx
// PURPOSE: Loading placeholder shown while products load
// USES: CSS shimmer animation from global.css
// ═══════════════════════════════════════════════════

const SkeletonCard = () => {
  return (
    <div style={s.card}>
      {/* Image placeholder */}
      <div style={s.img} className="skeleton" />

      {/* Body placeholders */}
      <div style={s.body}>
        <div style={{ ...s.line, width: "40%" }} className="skeleton" />
        <div style={{ ...s.line, width: "90%", height: "14px" }} className="skeleton" />
        <div style={{ ...s.line, width: "70%", height: "14px" }} className="skeleton" />
        <div style={{ ...s.line, width: "55%" }} className="skeleton" />
        <div style={{ ...s.line, width: "45%" }} className="skeleton" />
        <div style={{ ...s.line, width: "100%", height: "36px", borderRadius: "8px", marginTop: "8px" }} className="skeleton" />
      </div>
    </div>
  );
};

// ── Multiple skeletons for grid ────────────────────
export const SkeletonGrid = ({ count = 8 }) => (
  <div style={s.grid}>
    {Array(count).fill(0).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

const s = {
  card: {
    background: "var(--card)", borderRadius: "12px",
    overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
  },
  img:  { height: "190px" },
  body: { padding: "14px", display: "flex", flexDirection: "column", gap: "10px" },
  line: { height: "11px", borderRadius: "6px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
    gap: "18px",
  },
};

export default SkeletonCard;