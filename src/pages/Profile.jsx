
import { useState, useEffect } from "react";
import { useNavigate, Link }   from "react-router-dom";
import { useCart }             from "../context/CartContext";
import { useWishlist }         from "../context/WishlistContext";
import { useToast }            from "../components/Toast";

const TABS = ["👤 Profile", "📦 Orders", "❤️ Wishlist", "⚙️ Settings"];

const Profile = () => {
  const navigate      = useNavigate();
  const { showToast } = useToast();
  const { cartCount } = useCart();
  const { wishlist }  = useWishlist();

  const [activeTab, setActiveTab] = useState(0);
  const [user,      setUser]      = useState(null);
  const [orders,    setOrders]    = useState([]);
  const [editMode,  setEditMode]  = useState(false);
  const [editForm,  setEditForm]  = useState({ name: "", email: "", phone: "" });

  // ── Load user from localStorage ─────────────────
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("shopzone_user") || "null");
    if (!u) { navigate("/login"); return; }
    setUser(u);
    setEditForm({ name: u.name, email: u.email, phone: u.phone || "" });

    const o = JSON.parse(localStorage.getItem("shopzone_orders") || "[]");
    setOrders(o.reverse()); // latest first
  }, []);

  // ── Logout ──────────────────────────────────────
  const handleLogout = () => {
    localStorage.removeItem("shopzone_user");
    showToast("👋 Logged out successfully", "info");
    navigate("/");
  };

  // ── Save profile edits ──────────────────────────
  const saveProfile = () => {
    if (!editForm.name.trim()) { showToast("Name cannot be empty", "error"); return; }
    const updated = { ...user, ...editForm };
    localStorage.setItem("shopzone_user", JSON.stringify(updated));
    setUser(updated);
    setEditMode(false);
    showToast("✅ Profile updated!", "success");
  };

  if (!user) return null;

  const avatarColor = "#6c63ff";
  const initials    = user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div style={s.page}>

      {/* ── Profile Hero ── */}
      <div style={s.hero}>
        <div style={s.heroBg} />
        <div style={s.heroContent}>
          <div style={{ ...s.avatar, background: avatarColor }}>
            {initials}
          </div>
          <div>
            <h2 style={s.heroName}>{user.name}</h2>
            <p style={s.heroEmail}>{user.email}</p>
            <div style={s.heroStats}>
              <div style={s.heroStat}>
                <span style={s.heroStatNum}>{orders.length}</span>
                <span style={s.heroStatLbl}>Orders</span>
              </div>
              <div style={s.heroStat}>
                <span style={s.heroStatNum}>{wishlist.length}</span>
                <span style={s.heroStatLbl}>Wishlist</span>
              </div>
              <div style={s.heroStat}>
                <span style={s.heroStatNum}>{cartCount}</span>
                <span style={s.heroStatLbl}>In Cart</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={s.tabs}>
        {TABS.map((tab, i) => (
          <button
            key={tab}
            style={{
              ...s.tabBtn,
              borderBottomColor: activeTab === i ? "#6c63ff" : "transparent",
              color:             activeTab === i ? "#6c63ff" : "var(--muted)",
              fontWeight:        activeTab === i ? 700 : 400,
            }}
            onClick={() => setActiveTab(i)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={s.content}>

        {/* ══════════════ TAB 0 — Profile ══════════════ */}
        {activeTab === 0 && (
          <div style={s.card}>
            <div style={s.cardHeader}>
              <h3 style={s.cardTitle}>Personal Information</h3>
              <button
                style={editMode ? s.saveBtn : s.editBtn}
                onClick={editMode ? saveProfile : () => setEditMode(true)}
              >
                {editMode ? "💾 Save" : "✏️ Edit"}
              </button>
            </div>

            <div style={s.fieldGrid}>
              {[
                { label: "Full Name",     key: "name",  type: "text"  },
                { label: "Email Address", key: "email", type: "email" },
                { label: "Phone Number",  key: "phone", type: "tel"   },
              ].map(f => (
                <div key={f.key} style={s.fieldGroup}>
                  <label style={s.fieldLabel}>{f.label}</label>
                  {editMode ? (
                    <input
                      type={f.type}
                      value={editForm[f.key]}
                      onChange={e => setEditForm(ef => ({ ...ef, [f.key]: e.target.value }))}
                      style={s.fieldInput}
                    />
                  ) : (
                    <div style={s.fieldValue}>
                      {user[f.key] || <span style={{ color: "var(--muted)" }}>Not set</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {editMode && (
              <button style={s.cancelBtn} onClick={() => setEditMode(false)}>
                Cancel
              </button>
            )}

            {/* Account info */}
            <div style={s.accountInfo}>
              <div style={s.infoRow}>
                <span style={s.infoLabel}>Member Since</span>
                <span style={s.infoVal}>{new Date().toLocaleDateString("en-IN", { month:"long", year:"numeric" })}</span>
              </div>
              <div style={s.infoRow}>
                <span style={s.infoLabel}>Account Type</span>
                <span style={{ ...s.infoVal, color: "#6c63ff", fontWeight: 600 }}>Free Plan</span>
              </div>
              <div style={s.infoRow}>
                <span style={s.infoLabel}>Total Orders</span>
                <span style={s.infoVal}>{orders.length}</span>
              </div>
            </div>

            {/* Logout */}
            <button style={s.logoutBtn} onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        )}

        {/* ══════════════ TAB 1 — Orders ══════════════ */}
        {activeTab === 1 && (
          <div>
            {orders.length === 0 ? (
              <div style={s.empty}>
                <div style={s.emptyIcon}>📦</div>
                <h3 style={s.emptyTitle}>No orders yet</h3>
                <p style={s.emptySub}>Your order history will appear here</p>
                <button style={s.shopBtn} onClick={() => navigate("/products")}>
                  Start Shopping →
                </button>
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id} style={s.orderCard}>
                  <div style={s.orderHeader}>
                    <div>
                      <div style={s.orderId}>Order #{order.id}</div>
                      <div style={s.orderDate}>
                        {new Date(order.date).toLocaleDateString("en-IN", {
                          day:"numeric", month:"long", year:"numeric",
                        })}
                      </div>
                    </div>
                    <div style={s.orderRight}>
                      <span style={s.orderStatus}>✅ {order.status}</span>
                      <span style={s.orderTotal}>${order.grandTotal?.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Order items */}
                  <div style={s.orderItems}>
                    {(order.items || []).slice(0, 3).map(item => (
                      <div key={item.id} style={s.orderItem}>
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          style={s.orderImg}
                        />
                        <div style={s.orderItemInfo}>
                          <div style={s.orderItemName}>{item.title}</div>
                          <div style={s.orderItemMeta}>Qty: {item.qty} × ${item.price}</div>
                        </div>
                      </div>
                    ))}
                    {(order.items || []).length > 3 && (
                      <div style={s.moreItems}>
                        +{order.items.length - 3} more items
                      </div>
                    )}
                  </div>

                  {/* Payment method */}
                  <div style={s.orderFooter}>
                    <span style={s.orderPayment}>
                      💳 {order.payment?.toUpperCase() || "COD"}
                    </span>
                    <span style={s.orderItems2}>
                      {order.items?.length} item(s)
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ══════════════ TAB 2 — Wishlist ══════════════ */}
        {activeTab === 2 && (
          <div>
            {wishlist.length === 0 ? (
              <div style={s.empty}>
                <div style={s.emptyIcon}>❤️</div>
                <h3 style={s.emptyTitle}>Your wishlist is empty</h3>
                <p style={s.emptySub}>Save items you love to find them easily</p>
                <button style={s.shopBtn} onClick={() => navigate("/products")}>
                  Discover Products →
                </button>
              </div>
            ) : (
              <div style={s.wishGrid}>
                {wishlist.map(item => (
                  <Link
                    key={item.id}
                    to={`/products/${item.id}`}
                    style={s.wishCard}
                  >
                    <img src={item.thumbnail} alt={item.title} style={s.wishImg} />
                    <div style={s.wishName}>{item.title}</div>
                    <div style={s.wishPrice}>${item.price}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══════════════ TAB 3 — Settings ══════════════ */}
        {activeTab === 3 && (
          <div style={s.card}>
            <h3 style={s.cardTitle}>Account Settings</h3>

            {[
              { label:"📧 Email Notifications", desc:"Get updates about orders and deals" },
              { label:"📱 SMS Alerts",           desc:"Order status via SMS"                },
              { label:"🎁 Promotional Emails",   desc:"Exclusive offers and discounts"      },
              { label:"🔒 Two-Factor Auth",       desc:"Extra security for your account"    },
            ].map((setting, i) => (
              <div key={i} style={s.settingRow}>
                <div>
                  <div style={s.settingLabel}>{setting.label}</div>
                  <div style={s.settingDesc}>{setting.desc}</div>
                </div>
                <label style={s.toggle}>
                  <input type="checkbox" defaultChecked={i < 2} style={{ display:"none" }} />
                  <div style={s.toggleTrack}>
                    <div style={s.toggleThumb} />
                  </div>
                </label>
              </div>
            ))}

            <div style={s.dangerZone}>
              <h4 style={s.dangerTitle}>⚠️ Danger Zone</h4>
              <button
                style={s.deleteBtn}
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete your account?")) {
                    localStorage.clear();
                    navigate("/");
                  }
                }}
              >
                🗑 Delete Account
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const s = {
  page:          { maxWidth:"900px", margin:"0 auto", padding:"24px" },

  // Hero
  hero:          { background:"linear-gradient(135deg,#1a1a2e,#16213e)", borderRadius:"16px", padding:"32px", marginBottom:"24px", position:"relative", overflow:"hidden" },
  heroBg:        { position:"absolute", inset:0, background:"radial-gradient(circle at 80% 50%,rgba(108,99,255,.3),transparent 60%)", pointerEvents:"none" },
  heroContent:   { display:"flex", alignItems:"center", gap:"24px", flexWrap:"wrap", position:"relative", zIndex:1 },
  avatar:        { width:"80px", height:"80px", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.8rem", fontWeight:800, color:"#fff", flexShrink:0, border:"3px solid rgba(255,255,255,.2)" },
  heroName:      { fontSize:"1.4rem", fontWeight:800, color:"#fff", marginBottom:"4px" },
  heroEmail:     { fontSize:".85rem", color:"rgba(255,255,255,.65)", marginBottom:"14px" },
  heroStats:     { display:"flex", gap:"24px" },
  heroStat:      { textAlign:"center" },
  heroStatNum:   { display:"block", fontSize:"1.3rem", fontWeight:800, color:"#6c63ff" },
  heroStatLbl:   { fontSize:".7rem", color:"rgba(255,255,255,.6)" },

  // Tabs
  tabs:          { display:"flex", borderBottom:"2px solid var(--border)", marginBottom:"24px", overflowX:"auto" },
  tabBtn:        { padding:"12px 20px", border:"none", borderBottom:"3px solid transparent", background:"transparent", fontSize:".88rem", cursor:"pointer", whiteSpace:"nowrap", transition:"all .2s" },

  content:       {},

  // Card
  card:          { background:"var(--card)", borderRadius:"14px", padding:"24px", boxShadow:"0 4px 20px rgba(0,0,0,0.08)" },
  cardHeader:    { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px" },
  cardTitle:     { fontSize:"1.05rem", fontWeight:700, color:"var(--dark)" },
  editBtn:       { background:"rgba(108,99,255,.1)", color:"#6c63ff", border:"1px solid rgba(108,99,255,.3)", borderRadius:"7px", padding:"7px 14px", fontSize:".82rem", fontWeight:600, cursor:"pointer" },
  saveBtn:       { background:"#6c63ff", color:"#fff", border:"none", borderRadius:"7px", padding:"7px 14px", fontSize:".82rem", fontWeight:600, cursor:"pointer" },
  cancelBtn:     { background:"var(--bg)", color:"var(--muted)", border:"1px solid var(--border)", borderRadius:"7px", padding:"8px 16px", fontSize:".82rem", cursor:"pointer", marginTop:"8px" },

  // Field grid
  fieldGrid:     { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"16px" },
  fieldGroup:    {},
  fieldLabel:    { fontSize:".78rem", fontWeight:600, color:"var(--muted)", marginBottom:"5px", display:"block" },
  fieldValue:    { fontSize:".9rem", fontWeight:500, color:"var(--dark)", padding:"10px 0", borderBottom:"1px solid var(--border)" },
  fieldInput:    { width:"100%", padding:"10px 12px", borderRadius:"8px", border:"1px solid var(--border)", background:"var(--input-bg)", color:"var(--dark)", fontSize:".88rem", outline:"none", boxSizing:"border-box" },

  // Account info
  accountInfo:   { background:"var(--bg)", borderRadius:"10px", padding:"14px", marginBottom:"18px" },
  infoRow:       { display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--border)" },
  infoLabel:     { fontSize:".83rem", color:"var(--muted)" },
  infoVal:       { fontSize:".83rem", fontWeight:600, color:"var(--dark)" },

  logoutBtn:     { width:"100%", background:"#fee2e2", color:"#dc2626", border:"none", borderRadius:"8px", padding:"12px", fontSize:".9rem", fontWeight:700, cursor:"pointer" },

  // Orders
  orderCard:     { background:"var(--card)", borderRadius:"12px", padding:"18px", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", marginBottom:"14px" },
  orderHeader:   { display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"14px", flexWrap:"wrap", gap:"8px" },
  orderId:       { fontSize:".9rem", fontWeight:700, color:"var(--dark)" },
  orderDate:     { fontSize:".75rem", color:"var(--muted)", marginTop:"3px" },
  orderRight:    { textAlign:"right" },
  orderStatus:   { display:"block", fontSize:".78rem", color:"#00c853", fontWeight:600 },
  orderTotal:    { display:"block", fontSize:"1rem", fontWeight:800, color:"#6c63ff", marginTop:"3px" },
  orderItems:    { display:"flex", flexDirection:"column", gap:"8px", marginBottom:"12px" },
  orderItem:     { display:"flex", alignItems:"center", gap:"10px" },
  orderImg:      { width:"44px", height:"44px", objectFit:"contain", borderRadius:"6px", background:"#f8fafc", padding:"4px", flexShrink:0 },
  orderItemInfo: { flex:1 },
  orderItemName: { fontSize:".8rem", fontWeight:600, color:"var(--dark)" },
  orderItemMeta: { fontSize:".7rem", color:"var(--muted)" },
  moreItems:     { fontSize:".75rem", color:"var(--muted)", fontStyle:"italic" },
  orderFooter:   { display:"flex", justifyContent:"space-between", paddingTop:"10px", borderTop:"1px solid var(--border)" },
  orderPayment:  { fontSize:".75rem", color:"var(--muted)" },
  orderItems2:   { fontSize:".75rem", color:"var(--muted)" },

  // Wishlist
  wishGrid:      { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:"14px" },
  wishCard:      { background:"var(--card)", borderRadius:"10px", padding:"12px", textDecoration:"none", boxShadow:"0 2px 8px rgba(0,0,0,0.06)", transition:"transform .2s" },
  wishImg:       { height:"100px", objectFit:"contain", width:"100%", marginBottom:"8px" },
  wishName:      { fontSize:".78rem", fontWeight:600, color:"var(--dark)", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" },
  wishPrice:     { fontSize:".85rem", fontWeight:700, color:"#6c63ff", marginTop:"4px" },

  // Settings
  settingRow:    { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:"1px solid var(--border)" },
  settingLabel:  { fontSize:".88rem", fontWeight:600, color:"var(--dark)" },
  settingDesc:   { fontSize:".75rem", color:"var(--muted)", marginTop:"2px" },
  toggle:        { cursor:"pointer" },
  toggleTrack:   { width:"42px", height:"24px", background:"#6c63ff", borderRadius:"12px", position:"relative" },
  toggleThumb:   { width:"18px", height:"18px", background:"#fff", borderRadius:"50%", position:"absolute", top:"3px", right:"3px", transition:"all .2s" },

  // Danger zone
  dangerZone:    { background:"#fef2f2", borderRadius:"10px", padding:"16px", marginTop:"20px", border:"1px solid #fecaca" },
  dangerTitle:   { fontSize:".88rem", fontWeight:700, color:"#dc2626", marginBottom:"10px" },
  deleteBtn:     { background:"#dc2626", color:"#fff", border:"none", borderRadius:"7px", padding:"9px 18px", fontSize:".82rem", fontWeight:600, cursor:"pointer" },

  // Empty
  empty:         { textAlign:"center", padding:"60px 20px" },
  emptyIcon:     { fontSize:"3.5rem", marginBottom:"14px" },
  emptyTitle:    { fontSize:"1.1rem", fontWeight:700, color:"var(--dark)", marginBottom:"6px" },
  emptySub:      { fontSize:".85rem", color:"var(--muted)", marginBottom:"20px" },
  shopBtn:       { background:"#6c63ff", color:"#fff", border:"none", borderRadius:"8px", padding:"11px 24px", fontSize:".9rem", fontWeight:700, cursor:"pointer" },
};

export default Profile;