// ═══════════════════════════════════════════════════
// src/context/CartContext.jsx
// PURPOSE: Global cart state — available everywhere
// FEATURES: add, remove, update qty, clear, persist
// ═══════════════════════════════════════════════════

import { createContext, useContext, useState, useEffect, useCallback } from "react";

// Step 1: Create the context
const CartContext = createContext();

// Step 2: Custom hook to use cart anywhere
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
};

// Step 3: Provider component — wraps the whole app
export const CartProvider = ({ children }) => {

  // Load cart from localStorage on first render
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("shopzone_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save cart to localStorage every time it changes
  useEffect(() => {
    localStorage.setItem("shopzone_cart", JSON.stringify(cart));
  }, [cart]);

  // ── Add product to cart ──────────────────────────
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        // Already in cart → increase quantity
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      // New product → add with qty 1
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  // ── Remove product from cart ─────────────────────
  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  // ── Increase quantity ────────────────────────────
  const increaseQty = useCallback((productId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, qty: item.qty + 1 } : item
      )
    );
  }, []);

  // ── Decrease quantity (min 1) ────────────────────
  const decreaseQty = useCallback((productId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, qty: Math.max(1, item.qty - 1) }
          : item
      )
    );
  }, []);

  // ── Clear entire cart ────────────────────────────
  const clearCart = useCallback(() => setCart([]), []);

  // ── Calculated values ────────────────────────────
  const cartCount    = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal     = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping     = subtotal > 50 ? 0 : 5.99;
  const tax          = subtotal * 0.08; // 8% tax
  const grandTotal   = subtotal + shipping + tax;

  return (
    <CartContext.Provider value={{
      cart,
      cartCount,
      subtotal,
      shipping,
      tax,
      grandTotal,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};