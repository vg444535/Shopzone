// ═══════════════════════════════════════════════════
// src/components/Toast.jsx
// PURPOSE: Global toast notification system
// USAGE:   import { useToast } from "./Toast"
//          const { showToast } = useToast()
//          showToast("Added to cart!", "success")
// ═══════════════════════════════════════════════════

import { createContext, useContext, useState, useCallback } from "react";

// ── Toast Context ──────────────────────────────────
const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be inside ToastProvider");
  return context;
};

// ── Toast icons per type ───────────────────────────
const ICONS = {
  success: "✅",
  error:   "❌",
  warning: "⚠️",
  info:    "ℹ️",
};

// ── Border colors per type ─────────────────────────
const COLORS = {
  success: "#00c853",
  error:   "#ff6584",
  warning: "#ff9f43",
  info:    "#6c63ff",
};

// ── Single Toast Item ──────────────────────────────
const ToastItem = ({ toast, onRemove }) => (
  <div
    style={{
      ...s.toast,
      borderLeftColor: COLORS[toast.type] || COLORS.info,
      animation: "toastIn .3s ease",
    }}
  >
    <span style={s.icon}>{ICONS[toast.type] || ICONS.info}</span>
    <span style={s.msg}>{toast.msg}</span>
    <button
      style={s.closeBtn}
      onClick={() => onRemove(toast.id)}
      aria-label="Close notification"
    >
      ✕
    </button>
  </div>
);

// ── Toast Provider — wraps the whole app ───────────
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // showToast("message", "success" | "error" | "warning" | "info")
  const showToast = useCallback((msg, type = "success", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg, type }]);

    // Auto remove after duration
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast Container — fixed bottom right */}
      <div style={s.container} role="alert" aria-live="polite">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onRemove={removeToast}
          />
        ))}
      </div>

      {/* Inject keyframe animation */}
      <style>{`
        @keyframes toastIn {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </ToastContext.Provider>
  );
};

const s = {
  container: {
    position: "fixed", bottom: "24px", right: "24px",
    zIndex: 9999, display: "flex", flexDirection: "column", gap: "8px",
  },
  toast: {
    background: "#1e293b", color: "#fff",
    padding: "12px 16px", borderRadius: "10px",
    fontSize: ".85rem", minWidth: "240px", maxWidth: "340px",
    borderLeft: "4px solid #6c63ff",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
    display: "flex", alignItems: "center", gap: "10px",
  },
  icon:     { fontSize: "1rem", flexShrink: 0 },
  msg:      { flex: 1, lineHeight: 1.4 },
  closeBtn: {
    background: "transparent", border: "none", color: "#9ca3af",
    cursor: "pointer", fontSize: ".8rem", flexShrink: 0,
    padding: "2px 4px", transition: "color .2s",
  },
};

export default ToastItem;