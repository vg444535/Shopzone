// ═══════════════════════════════════════════════════
// src/pages/Register.jsx
// PURPOSE: Registration page with full validation
// FEATURES: Form validation, localStorage auth
// ═══════════════════════════════════════════════════

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";

const Register = () => {
  const navigate    = useNavigate();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: "", email: "", password: "", confirmPassword: "", phone: "",
  });
  const [errors,   setErrors]   = useState({});
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [agreed,   setAgreed]   = useState(false);

  // ── Input change ───────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: "" }));
  };

  // ── Validation ─────────────────────────────────
  const validate = () => {
    const errs = {};
    if (!form.name.trim())                      errs.name            = "Full name is required";
    else if (form.name.trim().length < 2)       errs.name            = "Name must be at least 2 characters";
    if (!form.email.trim())                     errs.email           = "Email is required";
    else if (!form.email.includes("@"))         errs.email           = "Enter a valid email address";
    if (!form.password)                         errs.password        = "Password is required";
    else if (form.password.length < 6)          errs.password        = "Password must be at least 6 characters";
    else if (!/[A-Z]/.test(form.password))      errs.password        = "Password must contain at least one uppercase letter";
    if (!form.confirmPassword)                  errs.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match";
    if (!agreed)                                errs.agreed          = "You must accept the terms to continue";
    return errs;
  };

  // ── Submit ─────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem("shopzone_users") || "[]");
    if (users.find(u => u.email === form.email)) {
      setErrors({ email: "This email is already registered" });
      setLoading(false);
      return;
    }

    // Save new user
    const newUser = { name: form.name, email: form.email, password: form.password, phone: form.phone };
    localStorage.setItem("shopzone_users", JSON.stringify([...users, newUser]));
    localStorage.setItem("shopzone_user",  JSON.stringify({ name: form.name, email: form.email }));

    showToast(`🎉 Welcome to ShopZone, ${form.name}!`, "success");
    navigate("/");
    setLoading(false);
  };

  // ── Password strength ──────────────────────────
  const getStrength = (pass) => {
    if (!pass) return { level: 0, label: "", color: "" };
    let score = 0;
    if (pass.length >= 6)  score++;
    if (pass.length >= 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    if (score <= 1) return { level: 20,  label: "Weak",   color: "#ff6584" };
    if (score <= 2) return { level: 40,  label: "Fair",   color: "#ff9f43" };
    if (score <= 3) return { level: 60,  label: "Good",   color: "#f59e0b" };
    if (score <= 4) return { level: 80,  label: "Strong", color: "#00c853" };
    return                 { level: 100, label: "Excellent", color: "#00c853" };
  };

  const strength = getStrength(form.password);

  return (
    <div style={s.page}>
      <div style={s.card}>

        {/* Logo */}
        <div style={s.logo}>Shop<span style={s.logoSpan}>Zone</span></div>
        <h2 style={s.title}>Create Your Account</h2>
        <p style={s.subtitle}>Join millions of happy shoppers</p>

        {/* ── Register Form ── */}
        <form onSubmit={handleSubmit} noValidate>

          {/* Full Name */}
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="name">Full Name</label>
            <input
              id="name" name="name" type="text"
              value={form.name} onChange={handleChange}
              placeholder="Enter your full name"
              style={{ ...s.input, borderColor: errors.name ? "#ff6584" : "var(--border)" }}
              autoComplete="name"
            />
            {errors.name && <span style={s.error}>{errors.name}</span>}
          </div>

          {/* Email */}
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="email">Email Address</label>
            <input
              id="email" name="email" type="email"
              value={form.email} onChange={handleChange}
              placeholder="Enter your email"
              style={{ ...s.input, borderColor: errors.email ? "#ff6584" : "var(--border)" }}
              autoComplete="email"
            />
            {errors.email && <span style={s.error}>{errors.email}</span>}
          </div>

          {/* Phone (optional) */}
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="phone">
              Phone Number <span style={s.optional}>(optional)</span>
            </label>
            <input
              id="phone" name="phone" type="tel"
              value={form.phone} onChange={handleChange}
              placeholder="Enter your phone number"
              style={{ ...s.input, borderColor: "var(--border)" }}
              autoComplete="tel"
            />
          </div>

          {/* Password */}
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="password">Password</label>
            <div style={s.passWrap}>
              <input
                id="password" name="password"
                type={showPass ? "text" : "password"}
                value={form.password} onChange={handleChange}
                placeholder="Create a strong password"
                style={{ ...s.input, borderColor: errors.password ? "#ff6584" : "var(--border)", paddingRight: "44px" }}
                autoComplete="new-password"
              />
              <button
                type="button" style={s.eyeBtn}
                onClick={() => setShowPass(p => !p)}
                aria-label="Toggle password visibility"
              >
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
            {/* Password strength bar */}
            {form.password && (
              <div style={s.strengthWrap}>
                <div style={s.strengthBar}>
                  <div style={{ ...s.strengthFill, width: `${strength.level}%`, background: strength.color }} />
                </div>
                <span style={{ ...s.strengthLabel, color: strength.color }}>
                  {strength.label}
                </span>
              </div>
            )}
            {errors.password && <span style={s.error}>{errors.password}</span>}
          </div>

          {/* Confirm Password */}
          <div style={s.formGroup}>
            <label style={s.label} htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword" name="confirmPassword"
              type={showPass ? "text" : "password"}
              value={form.confirmPassword} onChange={handleChange}
              placeholder="Re-enter your password"
              style={{ ...s.input, borderColor: errors.confirmPassword ? "#ff6584" : "var(--border)" }}
              autoComplete="new-password"
            />
            {form.confirmPassword && form.password === form.confirmPassword && (
              <span style={{ ...s.error, color: "#00c853" }}>✓ Passwords match</span>
            )}
            {errors.confirmPassword && <span style={s.error}>{errors.confirmPassword}</span>}
          </div>

          {/* Terms checkbox */}
          <div style={s.checkGroup}>
            <input
              id="terms" type="checkbox"
              checked={agreed} onChange={e => setAgreed(e.target.checked)}
              style={s.checkbox}
            />
            <label htmlFor="terms" style={s.checkLabel}>
              I agree to the{" "}
              <a href="#" style={s.termsLink}>Terms of Service</a>
              {" "}and{" "}
              <a href="#" style={s.termsLink}>Privacy Policy</a>
            </label>
          </div>
          {errors.agreed && <span style={s.error}>{errors.agreed}</span>}

          {/* Submit */}
          <button
            type="submit"
            style={{ ...s.submitBtn, opacity: loading ? .75 : 1 }}
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account →"}
          </button>
        </form>

        {/* Login link */}
        <p style={s.loginText}>
          Already have an account?{" "}
          <Link to="/login" style={s.loginLink}>Sign in →</Link>
        </p>

        <div style={{ textAlign: "center", marginTop: "10px" }}>
          <Link to="/" style={s.homeLink}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

const s = {
  page:            { minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 16px", background: "var(--bg)" },
  card:            { background: "var(--card)", borderRadius: "16px", padding: "36px 32px", width: "100%", maxWidth: "440px", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" },
  logo:            { fontSize: "1.5rem", fontWeight: 800, textAlign: "center", marginBottom: "6px", color: "var(--dark)" },
  logoSpan:        { color: "#6c63ff" },
  title:           { fontSize: "1.25rem", fontWeight: 700, color: "var(--dark)", textAlign: "center", marginBottom: "4px" },
  subtitle:        { fontSize: ".83rem", color: "var(--muted)", textAlign: "center", marginBottom: "22px" },
  formGroup:       { marginBottom: "16px" },
  label:           { display: "block", fontSize: ".83rem", fontWeight: 600, color: "var(--dark)", marginBottom: "6px" },
  optional:        { fontWeight: 400, color: "var(--muted)", fontSize: ".75rem" },
  input:           { width: "100%", padding: "11px 14px", borderRadius: "8px", border: "1px solid", background: "var(--input-bg)", color: "var(--dark)", fontSize: ".88rem", outline: "none", transition: "border-color .2s", boxSizing: "border-box" },
  passWrap:        { position: "relative" },
  eyeBtn:          { position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem" },
  strengthWrap:    { display: "flex", alignItems: "center", gap: "10px", marginTop: "6px" },
  strengthBar:     { flex: 1, height: "5px", background: "var(--border)", borderRadius: "4px", overflow: "hidden" },
  strengthFill:    { height: "100%", borderRadius: "4px", transition: "width .4s, background .4s" },
  strengthLabel:   { fontSize: ".72rem", fontWeight: 600, minWidth: "60px" },
  error:           { fontSize: ".75rem", color: "#ff6584", marginTop: "5px", display: "block" },
  checkGroup:      { display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "6px", marginTop: "4px" },
  checkbox:        { marginTop: "2px", accentColor: "#6c63ff", width: "16px", height: "16px", flexShrink: 0 },
  checkLabel:      { fontSize: ".82rem", color: "var(--muted)", lineHeight: 1.4 },
  termsLink:       { color: "#6c63ff", textDecoration: "none" },
  submitBtn:       { width: "100%", background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "13px", fontSize: ".95rem", fontWeight: 700, cursor: "pointer", marginTop: "10px" },
  loginText:       { textAlign: "center", fontSize: ".85rem", color: "var(--muted)", marginTop: "18px" },
  loginLink:       { color: "#6c63ff", textDecoration: "none", fontWeight: 600 },
  homeLink:        { fontSize: ".8rem", color: "var(--muted)", textDecoration: "none" },
};

export default Register;