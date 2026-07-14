// ═══════════════════════════════════════════════════
// src/pages/Login.jsx
// PURPOSE: Login page with form validation
// FEATURES: Email/password login, localStorage auth
// ═══════════════════════════════════════════════════

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";

const Login = () => {
  const navigate    = useNavigate();
  const { showToast } = useToast();

  const [form, setForm]     = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  // ── Input change handler ───────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    // Clear error on type
    if (errors[name]) setErrors(er => ({ ...er, [name]: "" }));
  };

  // ── Validation ─────────────────────────────────
  const validate = () => {
    const errs = {};
    if (!form.email.trim())             errs.email    = "Email is required";
    else if (!form.email.includes("@")) errs.email    = "Enter a valid email";
    if (!form.password)                 errs.password = "Password is required";
    else if (form.password.length < 6)  errs.password = "Password must be 6+ characters";
    return errs;
  };

  // ── Submit ─────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    // Simulate API call delay
    await new Promise(r => setTimeout(r, 1200));

    // Check localStorage for registered users
    const users = JSON.parse(localStorage.getItem("shopzone_users") || "[]");
    const user  = users.find(u => u.email === form.email && u.password === form.password);

    if (user) {
      // Save logged-in user session
      localStorage.setItem("shopzone_user", JSON.stringify({ name: user.name, email: user.email }));
      showToast(`👋 Welcome back, ${user.name}!`, "success");
      navigate("/");
    } else {
      // Demo login fallback
      if (form.email === "demo@shopzone.com" && form.password === "demo123") {
        localStorage.setItem("shopzone_user", JSON.stringify({ name: "Demo User", email: form.email }));
        showToast("👋 Welcome, Demo User!", "success");
        navigate("/");
      } else {
        setErrors({ password: "Invalid email or password" });
        showToast("❌ Invalid credentials", "error");
      }
    }
    setLoading(false);
  };

  return (
    <div style={s.page}>
      <div style={s.card}>

        {/* Logo */}
        <div style={s.logo}>
          Shop<span style={s.logoSpan}>Zone</span>
        </div>
        <h2 style={s.title}>Welcome Back!</h2>
        <p style={s.subtitle}>Sign in to your account</p>

        {/* Demo credentials hint */}
        <div style={s.demoHint}>
          <strong>Demo:</strong> demo@shopzone.com / demo123
        </div>

        {/* ── Login Form ── */}
        <form onSubmit={handleSubmit} noValidate>

          {/* Email */}
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              style={{ ...s.input, borderColor: errors.email ? "#ff6584" : "var(--border)" }}
              autoComplete="email"
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span id="email-error" style={s.error}>{errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div style={s.formGroup}>
            <div style={s.labelRow}>
              <label style={s.label} htmlFor="password">Password</label>
              <Link to="/forgot-password" style={s.forgotLink}>Forgot password?</Link>
            </div>
            <div style={s.passWrap}>
              <input
                id="password"
                name="password"
                type={showPass ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                style={{ ...s.input, borderColor: errors.password ? "#ff6584" : "var(--border)", paddingRight: "44px" }}
                autoComplete="current-password"
                aria-describedby={errors.password ? "pass-error" : undefined}
              />
              <button
                type="button"
                style={s.eyeBtn}
                onClick={() => setShowPass(p => !p)}
                aria-label={showPass ? "Hide password" : "Show password"}
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
            {errors.password && (
              <span id="pass-error" style={s.error}>{errors.password}</span>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            style={{ ...s.submitBtn, opacity: loading ? .75 : 1 }}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In →"}
          </button>
        </form>

        {/* Divider */}
        <div style={s.divider}><span style={s.dividerText}>or</span></div>

        {/* Register link */}
        <p style={s.registerText}>
          Don't have an account?{" "}
          <Link to="/register" style={s.registerLink}>Create one free →</Link>
        </p>

        {/* Back to home */}
        <div style={{ textAlign: "center", marginTop: "14px" }}>
          <Link to="/" style={s.homeLink}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

const s = {
  page:        { minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 16px", background: "var(--bg)" },
  card:        { background: "var(--card)", borderRadius: "16px", padding: "36px 32px", width: "100%", maxWidth: "420px", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" },
  logo:        { fontSize: "1.6rem", fontWeight: 800, textAlign: "center", marginBottom: "6px", color: "var(--dark)" },
  logoSpan:    { color: "#6c63ff" },
  title:       { fontSize: "1.3rem", fontWeight: 700, color: "var(--dark)", textAlign: "center", marginBottom: "4px" },
  subtitle:    { fontSize: ".85rem", color: "var(--muted)", textAlign: "center", marginBottom: "20px" },
  demoHint:    { background: "rgba(108,99,255,.08)", border: "1px solid rgba(108,99,255,.2)", borderRadius: "8px", padding: "10px 14px", fontSize: ".78rem", color: "#6c63ff", marginBottom: "20px", textAlign: "center" },
  formGroup:   { marginBottom: "18px" },
  labelRow:    { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" },
  label:       { display: "block", fontSize: ".85rem", fontWeight: 600, color: "var(--dark)", marginBottom: "6px" },
  input:       { width: "100%", padding: "11px 14px", borderRadius: "8px", border: "1px solid", background: "var(--input-bg)", color: "var(--dark)", fontSize: ".9rem", outline: "none", transition: "border-color .2s", boxSizing: "border-box" },
  passWrap:    { position: "relative" },
  eyeBtn:      { position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem" },
  forgotLink:  { fontSize: ".78rem", color: "#6c63ff", textDecoration: "none" },
  error:       { fontSize: ".75rem", color: "#ff6584", marginTop: "5px", display: "block" },
  submitBtn:   { width: "100%", background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "13px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer", transition: "all .2s", marginTop: "4px" },
  divider:     { textAlign: "center", borderTop: "1px solid var(--border)", margin: "22px 0 0", position: "relative" },
  dividerText: { background: "var(--card)", padding: "0 12px", color: "var(--muted)", fontSize: ".8rem", position: "relative", top: "-10px" },
  registerText:{ textAlign: "center", fontSize: ".85rem", color: "var(--muted)", marginTop: "6px" },
  registerLink:{ color: "#6c63ff", textDecoration: "none", fontWeight: 600 },
  homeLink:    { fontSize: ".8rem", color: "var(--muted)", textDecoration: "none" },
};

export default Login;