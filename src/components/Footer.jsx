
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={s.footer}>

      {/* ── MAIN FOOTER GRID ── */}
      <div style={s.grid}>

        {/* Column 1 — Brand */}
        <div style={s.col}>
          <div style={s.logo}>Shop<span style={s.logoSpan}>Zone</span></div>
          <p style={s.desc}>
            Your one-stop destination for fashion, electronics, beauty,
            grocery and more. Shop smarter, live better.
          </p>
          <div style={s.socialRow}>
            {["f", "t", "in", "yt", "ig"].map((icon) => (
              <button key={icon} style={s.soc}
                onMouseEnter={e => Object.assign(e.currentTarget.style, { background: "#6c63ff", borderColor: "#6c63ff", color: "#fff" })}
                onMouseLeave={e => Object.assign(e.currentTarget.style, { background: "transparent", borderColor: "#374151", color: "#9ca3af" })}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Column 2 — Quick Links */}
        <div style={s.col}>
          <h4 style={s.colTitle}>Quick Links</h4>
          <ul style={s.list}>
            {[
              { label: "Home",         to: "/"         },
              { label: "Products",     to: "/products" },
              { label: "Cart",         to: "/cart"     },
              { label: "Wishlist",     to: "/wishlist" },
              { label: "My Profile",   to: "/profile"  },
              { label: "Checkout",     to: "/checkout" },
            ].map((l) => (
              <li key={l.label}>
                <Link to={l.to} style={s.link}
                  onMouseEnter={e => e.currentTarget.style.color = "#6c63ff"}
                  onMouseLeave={e => e.currentTarget.style.color = "#9ca3af"}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Categories */}
        <div style={s.col}>
          <h4 style={s.colTitle}>Categories</h4>
          <ul style={s.list}>
            {[
              { label: "📱 Electronics", to: "/products?cat=smartphones"      },
              { label: "💻 Laptops",     to: "/products?cat=laptops"          },
              { label: "💆 Skincare",    to: "/products?cat=skincare"         },
              { label: "🌸 Fragrances",  to: "/products?cat=fragrances"       },
              { label: "🏠 Home Decor",  to: "/products?cat=home-decoration"  },
              { label: "⌚ Watches",     to: "/products?cat=mens-watches"     },
            ].map((l) => (
              <li key={l.label}>
                <Link to={l.to} style={s.link}
                  onMouseEnter={e => e.currentTarget.style.color = "#6c63ff"}
                  onMouseLeave={e => e.currentTarget.style.color = "#9ca3af"}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 — Customer Service */}
        <div style={s.col}>
          <h4 style={s.colTitle}>Customer Service</h4>
          <ul style={s.list}>
            {["Help Center", "Track Order", "Returns & Refunds",
              "Shipping Info", "Privacy Policy", "Terms & Conditions"].map((l) => (
              <li key={l}>
                <a href="#" style={s.link}
                  onMouseEnter={e => e.currentTarget.style.color = "#6c63ff"}
                  onMouseLeave={e => e.currentTarget.style.color = "#9ca3af"}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 5 — Contact */}
        <div style={s.col}>
          <h4 style={s.colTitle}>Contact Us</h4>
          <ul style={s.list}>
            {[
              "📍 Mumbai, India",
              "📞 1800-123-4567",
              "✉️ help@shopzone.in",
              "🕐 24/7 Support",
            ].map((l) => (
              <li key={l} style={{ ...s.link, cursor: "default" }}>{l}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div style={s.bottom}>
        <span style={s.bottomLogo}>ShopZone™</span>
        <p style={s.copy}>© {year} ShopZone. All rights reserved.</p>
        <p style={s.copy}>Privacy Policy · Terms · Sitemap</p>
      </div>
    </footer>
  );
};

const s = {
  footer:    { background: "#16213e", color: "#fff", padding: "48px 24px 0" },
  grid:      { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: "32px", marginBottom: "32px" },
  col:       {},
  logo:      { fontSize: "1.4rem", fontWeight: 800, marginBottom: "12px" },
  logoSpan:  { color: "#6c63ff" },
  desc:      { fontSize: ".8rem", color: "#9ca3af", lineHeight: 1.7, marginBottom: "14px" },
  colTitle:  { fontSize: ".95rem", marginBottom: "14px", color: "#6c63ff", fontWeight: 700 },
  list:      { display: "flex", flexDirection: "column", gap: "8px" },
  link:      { fontSize: ".8rem", color: "#9ca3af", textDecoration: "none", transition: "color .2s", cursor: "pointer" },
  socialRow: { display: "flex", gap: "8px" },
  soc: {
    width: "34px", height: "34px", borderRadius: "50%",
    border: "1px solid #374151", background: "transparent",
    color: "#9ca3af", cursor: "pointer", transition: "all .2s",
    fontSize: ".82rem", display: "flex", alignItems: "center", justifyContent: "center",
  },
  bottom: {
    borderTop: "1px solid #1f2937", padding: "16px 0",
    display: "flex", justifyContent: "space-between",
    alignItems: "center", flexWrap: "wrap", gap: "8px",
  },
  bottomLogo: { fontSize: "1.1rem", fontWeight: 800, color: "#6c63ff" },
  copy:       { fontSize: ".75rem", color: "#6b7280" },
};

export default Footer;














