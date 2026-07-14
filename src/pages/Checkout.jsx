
const PAYMENT_METHODS = [
  { id: "cod",    label: "Cash on Delivery", icon: "💵", desc: "Pay when your order arrives" },
  { id: "card",   label: "Credit / Debit Card", icon: "💳", desc: "Visa, Mastercard, Rupay" },
  { id: "upi",    label: "UPI Payment", icon: "📱", desc: "GPay, PhonePe, Paytm, BHIM" },
  { id: "wallet", label: "Digital Wallet", icon: "👛", desc: "Paytm Wallet, Amazon Pay" },
];

const Checkout = () => {
  const navigate      = useNavigate();
  const { showToast } = useToast();
  const { cart, subtotal, shipping, tax, grandTotal, clearCart } = useCart();

  const [step,    setStep]    = useState(1); // 1=address, 2=payment, 3=review
  const [payment, setPayment] = useState("cod");
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState({
    fullName: "", email: "", phone: "",
    address1: "", address2: "",
    city: "", state: "", pincode: "", country: "India",
  });
  const [addrErrors, setAddrErrors] = useState({});

  const [card, setCard] = useState({
    number: "", name: "", expiry: "", cvv: "",
  });

  // ── Address change ──────────────────────────────
  const handleAddrChange = (e) => {
    const { name, value } = e.target;
    setAddress(a => ({ ...a, [name]: value }));
    if (addrErrors[name]) setAddrErrors(er => ({ ...er, [name]: "" }));
  };

  // ── Validate address ────────────────────────────
  const validateAddress = () => {
    const errs = {};
    if (!address.fullName.trim())  errs.fullName = "Full name is required";
    if (!address.email.trim() || !address.email.includes("@"))
                                   errs.email    = "Valid email is required";
    if (!address.phone.trim() || address.phone.length < 10)
                                   errs.phone    = "Valid phone number is required";
    if (!address.address1.trim())  errs.address1 = "Address is required";
    if (!address.city.trim())      errs.city     = "City is required";
    if (!address.state.trim())     errs.state    = "State is required";
    if (!address.pincode.trim() || address.pincode.length < 6)
                                   errs.pincode  = "Valid pincode is required";
    return errs;
  };

  // ── Step 1 → 2 ──────────────────────────────────
  const handleNextStep = () => {
    const errs = validateAddress();
    if (Object.keys(errs).length) { setAddrErrors(errs); return; }
    setStep(2);
    window.scrollTo(0, 0);
  };

  // ── Place order ─────────────────────────────────
  const placeOrder = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));

    // Generate order ID
    const orderId = "SZ" + Date.now().toString().slice(-8).toUpperCase();

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem("shopzone_orders") || "[]");
    orders.push({
      id: orderId,
      items: cart,
      address,
      payment,
      subtotal, shipping, tax, grandTotal,
      date: new Date().toISOString(),
      status: "Confirmed",
    });
    localStorage.setItem("shopzone_orders", JSON.stringify(orders));

    clearCart();
    setLoading(false);
    navigate(`/order-success?orderId=${orderId}`);
  };

  // ── Empty cart guard ────────────────────────────
  if (cart.length === 0) return (
    <div style={s.emptyPage}>
      <div style={s.emptyIcon}>🛒</div>
      <h2 style={s.emptyTitle}>Your cart is empty</h2>
      <p style={s.emptySub}>Add some products before checking out.</p>
      <button style={s.shopBtn} onClick={() => navigate("/products")}>
        Start Shopping →
      </button>
    </div>
  );

  return (
    <div style={s.page}>
      <h1 style={s.pageTitle}>Checkout</h1>

      {/* ── Step Indicator ── */}
      <div style={s.steps}>
        {[
          { num: 1, label: "Shipping" },
          { num: 2, label: "Payment"  },
          { num: 3, label: "Review"   },
        ].map((st, i) => (
          <div key={st.num} style={s.stepWrap}>
            <div style={{
              ...s.stepCircle,
              background: step >= st.num ? "#6c63ff" : "var(--border)",
              color:      step >= st.num ? "#fff"    : "var(--muted)",
            }}>
              {step > st.num ? "✓" : st.num}
            </div>
            <span style={{ ...s.stepLabel, color: step >= st.num ? "#6c63ff" : "var(--muted)" }}>
              {st.label}
            </span>
            {i < 2 && <div style={{ ...s.stepLine, background: step > st.num ? "#6c63ff" : "var(--border)" }} />}
          </div>
        ))}
      </div>

      <div style={s.layout}>

        {/* ══════════════════════════════════════
            LEFT — Form Steps
        ══════════════════════════════════════ */}
        <div style={s.formCol}>

          {/* ── STEP 1: Shipping Address ── */}
          {step === 1 && (
            <div style={s.card}>
              <h2 style={s.cardTitle}>📦 Shipping Address</h2>

              <div style={s.row2}>
                <Field label="Full Name *"   name="fullName"  value={address.fullName}  onChange={handleAddrChange} error={addrErrors.fullName}  placeholder="John Doe" />
                <Field label="Email *"       name="email"     value={address.email}     onChange={handleAddrChange} error={addrErrors.email}     placeholder="john@email.com" type="email" />
              </div>
              <Field label="Phone Number *"  name="phone"     value={address.phone}     onChange={handleAddrChange} error={addrErrors.phone}     placeholder="+91 98765 43210" type="tel" />
              <Field label="Address Line 1 *"name="address1"  value={address.address1}  onChange={handleAddrChange} error={addrErrors.address1}  placeholder="House/Flat No, Street" />
              <Field label="Address Line 2"  name="address2"  value={address.address2}  onChange={handleAddrChange} placeholder="Area, Landmark (optional)" />
              <div style={s.row3}>
                <Field label="City *"    name="city"    value={address.city}    onChange={handleAddrChange} error={addrErrors.city}    placeholder="Mumbai" />
                <Field label="State *"   name="state"   value={address.state}   onChange={handleAddrChange} error={addrErrors.state}   placeholder="Maharashtra" />
                <Field label="Pincode *" name="pincode" value={address.pincode} onChange={handleAddrChange} error={addrErrors.pincode} placeholder="400001" type="number" />
              </div>
              <Field label="Country" name="country" value={address.country} onChange={handleAddrChange} placeholder="India" />

              <button style={s.nextBtn} onClick={handleNextStep}>
                Continue to Payment →
              </button>
            </div>
          )}

          {/* ── STEP 2: Payment ── */}
          {step === 2 && (
            <div style={s.card}>
              <h2 style={s.cardTitle}>💳 Payment Method</h2>

              <div style={s.payMethods}>
                {PAYMENT_METHODS.map(pm => (
                  <div
                    key={pm.id}
                    style={{
                      ...s.payCard,
                      borderColor:  payment === pm.id ? "#6c63ff" : "var(--border)",
                      background:   payment === pm.id ? "rgba(108,99,255,.05)" : "var(--card)",
                    }}
                    onClick={() => setPayment(pm.id)}
                    role="radio"
                    aria-checked={payment === pm.id}
                    tabIndex={0}
                  >
                    <div style={s.payRadio}>
                      <div style={{
                        ...s.radioInner,
                        background: payment === pm.id ? "#6c63ff" : "transparent",
                        borderColor: payment === pm.id ? "#6c63ff" : "var(--muted)",
                      }} />
                    </div>
                    <span style={s.payIcon}>{pm.icon}</span>
                    <div>
                      <div style={s.payLabel}>{pm.label}</div>
                      <div style={s.payDesc}>{pm.desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Card details form */}
              {payment === "card" && (
                <div style={s.cardDetails}>
                  <h4 style={s.cardDetailsTitle}>Enter Card Details</h4>
                  <Field label="Card Number"      name="number" value={card.number} onChange={e => setCard(c=>({...c,number:e.target.value}))} placeholder="1234 5678 9012 3456" />
                  <Field label="Name on Card"     name="name"   value={card.name}   onChange={e => setCard(c=>({...c,name:e.target.value}))}   placeholder="JOHN DOE" />
                  <div style={s.row2}>
                    <Field label="Expiry (MM/YY)" name="expiry" value={card.expiry} onChange={e => setCard(c=>({...c,expiry:e.target.value}))} placeholder="12/26" />
                    <Field label="CVV"             name="cvv"   value={card.cvv}    onChange={e => setCard(c=>({...c,cvv:e.target.value}))}    placeholder="123" type="password" />
                  </div>
                  <p style={s.secureNote}>🔒 Your card details are encrypted and secure</p>
                </div>
              )}

              {payment === "upi" && (
                <div style={s.cardDetails}>
                  <Field label="UPI ID" name="upi" value="" onChange={()=>{}} placeholder="yourname@upi" />
                  <p style={s.secureNote}>📱 You'll receive a payment request on your UPI app</p>
                </div>
              )}

              <div style={s.stepBtns}>
                <button style={s.backBtn2} onClick={() => setStep(1)}>← Back</button>
                <button style={s.nextBtn} onClick={() => { setStep(3); window.scrollTo(0,0); }}>
                  Review Order →
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: Review Order ── */}
          {step === 3 && (
            <div style={s.card}>
              <h2 style={s.cardTitle}>📋 Review Your Order</h2>

              {/* Shipping summary */}
              <div style={s.reviewSection}>
                <div style={s.reviewHeader}>
                  <span style={s.reviewLabel}>📦 Shipping To</span>
                  <button style={s.editBtn} onClick={() => setStep(1)}>Edit</button>
                </div>
                <p style={s.reviewValue}>
                  {address.fullName} · {address.phone}<br/>
                  {address.address1}{address.address2 ? `, ${address.address2}` : ""}<br/>
                  {address.city}, {address.state} - {address.pincode}
                </p>
              </div>

              {/* Payment summary */}
              <div style={s.reviewSection}>
                <div style={s.reviewHeader}>
                  <span style={s.reviewLabel}>💳 Payment</span>
                  <button style={s.editBtn} onClick={() => setStep(2)}>Edit</button>
                </div>
                <p style={s.reviewValue}>
                  {PAYMENT_METHODS.find(p => p.id === payment)?.label}
                </p>
              </div>

              {/* Items */}
              <div style={s.reviewSection}>
                <div style={s.reviewLabel}>🛒 Items ({cart.length})</div>
                {cart.map(item => (
                  <div key={item.id} style={s.reviewItem}>
                    <img src={item.thumbnail} alt={item.title} style={s.reviewImg} />
                    <div style={s.reviewItemInfo}>
                      <div style={s.reviewItemName}>{item.title}</div>
                      <div style={s.reviewItemMeta}>Qty: {item.qty} × ${item.price}</div>
                    </div>
                    <div style={s.reviewItemPrice}>${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div style={s.stepBtns}>
                <button style={s.backBtn2} onClick={() => setStep(2)}>← Back</button>
                <button
                  style={{ ...s.placeBtn, opacity: loading ? .75 : 1 }}
                  onClick={placeOrder}
                  disabled={loading}
                >
                  {loading ? "Placing Order..." : "✅ Place Order"}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ══════════════════════════════════════
            RIGHT — Order Summary
        ══════════════════════════════════════ */}
        <div style={s.summaryCol}>
          <div style={s.summaryCard}>
            <h3 style={s.summaryTitle}>Order Summary</h3>

            {/* Items list */}
            <div style={s.summaryItems}>
              {cart.map(item => (
                <div key={item.id} style={s.summaryItem}>
                  <img src={item.thumbnail} alt={item.title} style={s.summaryImg} />
                  <div style={s.summaryInfo}>
                    <div style={s.summaryName}>{item.title.slice(0, 24)}...</div>
                    <div style={s.summaryQty}>Qty: {item.qty}</div>
                  </div>
                  <div style={s.summaryPrice}>${(item.price * item.qty).toFixed(2)}</div>
                </div>
              ))}
            </div>

            {/* Price breakdown */}
            <div style={s.priceRows}>
              {[
                { label: "Subtotal",  val: `$${subtotal.toFixed(2)}` },
                { label: "Shipping",  val: shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`, green: shipping === 0 },
                { label: "Tax (8%)",  val: `$${tax.toFixed(2)}` },
              ].map(r => (
                <div key={r.label} style={s.priceRow}>
                  <span style={s.priceLabel}>{r.label}</span>
                  <span style={{ ...s.priceVal, color: r.green ? "#00c853" : "inherit" }}>{r.val}</span>
                </div>
              ))}
              <div style={s.grandRow}>
                <span style={s.grandLabel}>Grand Total</span>
                <span style={s.grandAmt}>${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div style={s.secureBadge}>🔒 Secure SSL Encrypted Checkout</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Reusable form field ────────────────────────────
const Field = ({ label, name, value, onChange, placeholder, type="text", error }) => (
  <div style={{ marginBottom: "14px" }}>
    <label style={{ display:"block", fontSize:".83rem", fontWeight:600, color:"var(--dark)", marginBottom:"5px" }}>
      {label}
    </label>
    <input
      name={name} type={type} value={value}
      onChange={onChange} placeholder={placeholder}
      style={{
        width:"100%", padding:"10px 13px", borderRadius:"8px",
        border:`1px solid ${error ? "#ff6584" : "var(--border)"}`,
        background:"var(--input-bg)", color:"var(--dark)",
        fontSize:".88rem", outline:"none", boxSizing:"border-box",
      }}
    />
    {error && <span style={{ fontSize:".72rem", color:"#ff6584", marginTop:"4px", display:"block" }}>{error}</span>}
  </div>
);

const s = {
  emptyPage:   { textAlign:"center", padding:"80px 24px" },
  emptyIcon:   { fontSize:"3.5rem", marginBottom:"14px" },
  emptyTitle:  { fontSize:"1.4rem", fontWeight:700, color:"var(--dark)", marginBottom:"8px" },
  emptySub:    { color:"var(--muted)", marginBottom:"20px" },
  shopBtn:     { background:"#6c63ff", color:"#fff", border:"none", borderRadius:"8px", padding:"11px 24px", fontSize:".9rem", fontWeight:700, cursor:"pointer" },

  page:        { padding:"24px", maxWidth:"1200px", margin:"0 auto" },
  pageTitle:   { fontSize:"1.6rem", fontWeight:800, color:"var(--dark)", marginBottom:"24px" },

  steps:       { display:"flex", alignItems:"center", justifyContent:"center", gap:"0", marginBottom:"32px" },
  stepWrap:    { display:"flex", alignItems:"center", gap:"0" },
  stepCircle:  { width:"36px", height:"36px", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".85rem", fontWeight:700, transition:"all .3s" },
  stepLabel:   { fontSize:".78rem", fontWeight:600, margin:"0 10px", whiteSpace:"nowrap", transition:"color .3s" },
  stepLine:    { width:"60px", height:"2px", transition:"background .3s" },

  layout:      { display:"grid", gridTemplateColumns:"1fr 340px", gap:"24px", alignItems:"start" },
  formCol:     {},
  card:        { background:"var(--card)", borderRadius:"14px", padding:"24px", boxShadow:"0 4px 20px rgba(0,0,0,0.08)", marginBottom:"16px" },
  cardTitle:   { fontSize:"1.1rem", fontWeight:700, color:"var(--dark)", marginBottom:"20px", paddingBottom:"14px", borderBottom:"1px solid var(--border)" },

  row2:        { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" },
  row3:        { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"12px" },

  nextBtn:     { width:"100%", background:"#6c63ff", color:"#fff", border:"none", borderRadius:"8px", padding:"13px", fontSize:".95rem", fontWeight:700, cursor:"pointer", marginTop:"8px" },
  backBtn2:    { background:"var(--bg)", color:"var(--dark)", border:"1px solid var(--border)", borderRadius:"8px", padding:"13px 20px", fontSize:".9rem", fontWeight:600, cursor:"pointer" },
  stepBtns:    { display:"flex", gap:"12px", marginTop:"16px" },
  placeBtn:    { flex:1, background:"#00c853", color:"#fff", border:"none", borderRadius:"8px", padding:"13px", fontSize:".95rem", fontWeight:700, cursor:"pointer" },

  payMethods:  { display:"flex", flexDirection:"column", gap:"10px", marginBottom:"16px" },
  payCard:     { display:"flex", alignItems:"center", gap:"14px", padding:"14px 16px", borderRadius:"10px", border:"2px solid", cursor:"pointer", transition:"all .2s" },
  payRadio:    { width:"18px", height:"18px", borderRadius:"50%", border:"2px solid var(--muted)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 },
  radioInner:  { width:"10px", height:"10px", borderRadius:"50%", border:"2px solid", transition:"all .2s" },
  payIcon:     { fontSize:"1.5rem" },
  payLabel:    { fontSize:".9rem", fontWeight:600, color:"var(--dark)" },
  payDesc:     { fontSize:".75rem", color:"var(--muted)" },
  cardDetails: { background:"var(--bg)", borderRadius:"10px", padding:"16px", marginBottom:"8px" },
  cardDetailsTitle:{ fontSize:".88rem", fontWeight:700, color:"var(--dark)", marginBottom:"12px" },
  secureNote:  { fontSize:".75rem", color:"var(--muted)", marginTop:"8px" },

  reviewSection:{ marginBottom:"16px", paddingBottom:"16px", borderBottom:"1px solid var(--border)" },
  reviewHeader: { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"8px" },
  reviewLabel:  { fontSize:".85rem", fontWeight:700, color:"var(--dark)" },
  editBtn:      { background:"transparent", border:"none", color:"#6c63ff", fontSize:".78rem", fontWeight:600, cursor:"pointer" },
  reviewValue:  { fontSize:".83rem", color:"var(--muted)", lineHeight:1.6 },
  reviewItem:   { display:"flex", alignItems:"center", gap:"10px", marginTop:"10px" },
  reviewImg:    { width:"48px", height:"48px", objectFit:"contain", borderRadius:"6px", background:"#f8fafc", padding:"4px" },
  reviewItemInfo:{ flex:1 },
  reviewItemName:{ fontSize:".82rem", fontWeight:600, color:"var(--dark)" },
  reviewItemMeta:{ fontSize:".72rem", color:"var(--muted)" },
  reviewItemPrice:{ fontSize:".88rem", fontWeight:700, color:"#6c63ff" },

  summaryCol:  {},
  summaryCard: { background:"var(--card)", borderRadius:"14px", padding:"20px", boxShadow:"0 4px 20px rgba(0,0,0,0.08)", position:"sticky", top:"80px" },
  summaryTitle:{ fontSize:"1rem", fontWeight:700, color:"var(--dark)", marginBottom:"16px", paddingBottom:"12px", borderBottom:"1px solid var(--border)" },
  summaryItems:{ display:"flex", flexDirection:"column", gap:"10px", marginBottom:"16px", paddingBottom:"16px", borderBottom:"1px solid var(--border)" },
  summaryItem: { display:"flex", alignItems:"center", gap:"10px" },
  summaryImg:  { width:"44px", height:"44px", objectFit:"contain", borderRadius:"6px", background:"#f8fafc", padding:"4px", flexShrink:0 },
  summaryInfo: { flex:1 },
  summaryName: { fontSize:".78rem", fontWeight:600, color:"var(--dark)" },
  summaryQty:  { fontSize:".7rem", color:"var(--muted)" },
  summaryPrice:{ fontSize:".82rem", fontWeight:700, color:"#6c63ff" },
  priceRows:   { display:"flex", flexDirection:"column", gap:"8px", marginBottom:"14px" },
  priceRow:    { display:"flex", justifyContent:"space-between" },
  priceLabel:  { fontSize:".83rem", color:"var(--muted)" },
  priceVal:    { fontSize:".83rem", fontWeight:600, color:"var(--dark)" },
  grandRow:    { display:"flex", justifyContent:"space-between", borderTop:"2px solid var(--border)", paddingTop:"12px", marginTop:"4px" },
  grandLabel:  { fontSize:"1rem", fontWeight:700, color:"var(--dark)" },
  grandAmt:    { fontSize:"1.2rem", fontWeight:800, color:"#6c63ff" },
  secureBadge: { textAlign:"center", fontSize:".75rem", color:"var(--muted)", marginTop:"14px" },
};

export default Checkout;