
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart }     from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useTheme }    from "../context/ThemeContext";
import useProducts     from "../hooks/useProducts";

const Navbar = ({ onCartOpen }) => {
  const { cartCount }     = useCart();
  const { wishlistCount } = useWishlist();
  const { dark, toggleTheme } = useTheme();

  const [query, setQuery]         = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug]     = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  const navigate    = useRef(useNavigate()).current;
  const inputRef    = useRef(null);
  const wrapRef     = useRef(null);

  // Fetch products for live suggestions
  const { products } = useProducts({ limit: 100 });

  // ── Live suggestions ──────────────────────────
  useEffect(() => {
    if (query.trim().length < 1) {
      setSuggestions([]);
      setShowSug(false);
      return;
    }
    const q = query.toLowerCase();
    const filtered = products
      .filter(p =>
        p.title?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        (typeof p.category === "string" ? p.category : p.category?.name || "")
          .toLowerCase().includes(q)
      )
      .slice(0, 7);
    setSuggestions(filtered);
    setShowSug(true);
  }, [query, products]);

  // ── Close suggestions on outside click ────────
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setShowSug(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Handle search submit ───────────────────────
  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowSug(false);
    navigate(`/products?search=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  // ── Click suggestion ───────────────────────────
  const handleSugClick = (product) => {
    setShowSug(false);
    setQuery("");
    navigate(`/products/${product.id}`);
  };

  return (
    <header style={styles.header}>
      {/* ── MAIN NAV ── */}
      <nav style={styles.nav}>

        {/* Logo */}
        <Link to="/" style={styles.logo}>
          Shop<span style={styles.logoSpan}>Zone</span>
        </Link>

        {/* Search Bar */}
        <div ref={wrapRef} style={styles.searchWrap}>
          <form onSubmit={handleSearch} style={styles.searchForm}>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands, categories..."
              style={styles.searchInput}
              aria-label="Search products"
            />
            <button type="submit" style={styles.searchBtn} aria-label="Search">
              🔍
            </button>
          </form>

          {/* Live Suggestions Dropdown */}
          {showSug && suggestions.length > 0 && (
            <div style={styles.suggestions}>
              {suggestions.map((p) => (
                <div
                  key={p.id}
                  style={styles.sugItem}
                  onClick={() => handleSugClick(p)}
                  onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    style={styles.sugImg}
                    loading="lazy"
                  />
                  <div>
                    <div style={styles.sugName}>{p.title}</div>
                    <div style={styles.sugPrice}>${p.price}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Nav Links */}
        <div style={styles.navLinks}>
          {/* Dark Mode */}
          <button
            onClick={toggleTheme}
            style={styles.iconBtn}
            aria-label="Toggle dark mode"
            title="Toggle theme"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          {/* Wishlist */}
          <Link to="/wishlist" style={styles.navLink} title="Wishlist">
            <div style={styles.iconWrap}>
              ❤️
              {wishlistCount > 0 && (
                <span style={styles.badge}>{wishlistCount}</span>
              )}
            </div>
            <span style={styles.navLbl}>Wishlist</span>
          </Link>

          {/* Cart */}
          <Link to="/cart" style={styles.navLink} title="Cart">
            <div style={styles.iconWrap}>
              🛒
              {cartCount > 0 && (
                <span style={styles.badge}>{cartCount}</span>
              )}
            </div>
            <span style={styles.navLbl}>Cart</span>
          </Link>

          {/* Login */}
          <Link to="/login" style={styles.navLink} title="Login">
            <div style={styles.iconWrap}>👤</div>
            <span style={styles.navLbl}>Login</span>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          style={styles.hamburger}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* ── CATEGORY NAV BAR ── */}
      <nav style={styles.catBar}>
        {[
          { label: "☰ All",          to: "/products"                    },
          { label: "📱 Electronics", to: "/products?cat=smartphones"     },
          { label: "💻 Laptops",     to: "/products?cat=laptops"         },
          { label: "💆 Skincare",    to: "/products?cat=skincare"        },
          { label: "🌸 Fragrances",  to: "/products?cat=fragrances"      },
          { label: "🏠 Home Decor",  to: "/products?cat=home-decoration" },
          { label: "🪑 Furniture",   to: "/products?cat=furniture"       },
          { label: "👕 Tops",        to: "/products?cat=tops"            },
          { label: "⌚ Watches",     to: "/products?cat=mens-watches"    },
          { label: "🔥 Flash Sale",  to: "/products?sale=true"          },
        ].map((item) => (
          <Link key={item.label} to={item.to} style={styles.catLink}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#fff"; e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.background = "transparent"; }}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* ── MOBILE MENU ── */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {[
            { label: "🏠 Home",      to: "/" },
            { label: "📦 Products",  to: "/products" },
            { label: "❤️ Wishlist",  to: "/wishlist" },
            { label: "🛒 Cart",      to: "/cart" },
            { label: "👤 Login",     to: "/login" },
            { label: "📝 Register",  to: "/register" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              style={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <button onClick={toggleTheme} style={styles.mobileTheme}>
            {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      )}
    </header>
  );
};

// ── Inline styles ──────────────────────────────────
const styles = {
  header: { position: "sticky", top: 0, zIndex: 1000 },
  nav: {
    background: "#16213e", display: "flex", alignItems: "center",
    gap: "12px", padding: "0 20px", height: "64px",
    boxShadow: "0 2px 20px rgba(0,0,0,0.3)",
  },
  logo: {
    fontSize: "1.4rem", fontWeight: 800, color: "#fff",
    textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0,
  },
  logoSpan: { color: "#6c63ff" },
  searchWrap: { flex: 1, maxWidth: "480px", position: "relative" },
  searchForm: {
    display: "flex", background: "rgba(255,255,255,0.1)",
    borderRadius: "8px", overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.15)",
  },
  searchInput: {
    flex: 1, padding: "10px 14px", background: "transparent",
    border: "none", color: "#fff", fontSize: ".88rem", outline: "none",
  },
  searchBtn: {
    background: "#6c63ff", border: "none", padding: "0 16px",
    color: "#fff", cursor: "pointer", fontSize: "1rem",
  },
  suggestions: {
    position: "absolute", top: "100%", left: 0, right: 0,
    background: "#16213e", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "0 0 10px 10px", maxHeight: "280px",
    overflowY: "auto", zIndex: 999,
  },
  sugItem: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "10px 14px", cursor: "pointer", transition: "background .2s",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
  },
  sugImg: {
    width: "36px", height: "36px", objectFit: "contain",
    borderRadius: "4px", background: "#fff", padding: "2px",
  },
  sugName:  { fontSize: ".82rem", color: "#fff" },
  sugPrice: { fontSize: ".75rem", color: "#6c63ff", marginTop: "2px" },
  navLinks: { display: "flex", alignItems: "center", gap: "4px", marginLeft: "auto" },
  iconBtn: {
    background: "rgba(255,255,255,0.1)", border: "none",
    borderRadius: "8px", padding: "8px 12px", color: "#fff",
    fontSize: "1rem", cursor: "pointer", flexShrink: 0,
  },
  navLink: {
    color: "#fff", textDecoration: "none", padding: "6px 10px",
    borderRadius: "8px", display: "flex", flexDirection: "column",
    alignItems: "center", gap: "2px", transition: "background .2s",
    flexShrink: 0,
  },
  iconWrap: { position: "relative", fontSize: "1.2rem" },
  badge: {
    position: "absolute", top: "-6px", right: "-8px",
    background: "#ff6584", color: "#fff", fontSize: ".6rem",
    fontWeight: 700, minWidth: "17px", height: "17px",
    borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
  },
  navLbl: { fontSize: ".62rem", color: "rgba(255,255,255,0.7)" },
  hamburger: {
    display: "none", background: "transparent", border: "none",
    color: "#fff", fontSize: "1.4rem", cursor: "pointer",
  },
  catBar: {
    background: "#0f3460", display: "flex", alignItems: "center",
    gap: "2px", padding: "6px 14px", overflowX: "auto",
    scrollbarWidth: "none",
  },
  catLink: {
    whiteSpace: "nowrap", padding: "6px 12px", borderRadius: "4px",
    fontSize: ".82rem", color: "#fff", textDecoration: "none",
    border: "2px solid transparent", transition: "all .2s",
  },
  mobileMenu: {
    background: "#16213e", display: "flex", flexDirection: "column",
    padding: "12px",
  },
  mobileLink: {
    color: "#fff", textDecoration: "none", padding: "12px 16px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    fontSize: ".9rem",
  },
  mobileTheme: {
    background: "transparent", border: "none", color: "#6c63ff",
    padding: "12px 16px", textAlign: "left", fontSize: ".9rem",
    cursor: "pointer",
  },
};

export default Navbar;














