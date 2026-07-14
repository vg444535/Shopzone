// ═══════════════════════════════════════════════════
// src/context/WishlistContext.jsx
// PURPOSE: Global wishlist state — available everywhere
// FEATURES: add, remove, move to cart, persist
// ═══════════════════════════════════════════════════

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useCart } from "./CartContext";

// Step 1: Create context
const WishlistContext = createContext();

// Step 2: Custom hook
export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
};

// Step 3: Provider
export const WishlistProvider = ({ children }) => {

  // Load wishlist from localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("shopzone_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const { addToCart } = useCart();

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("shopzone_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // ── Add to wishlist ──────────────────────────────
  const addToWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) return prev; // already exists
      return [...prev, product];
    });
  }, []);

  // ── Remove from wishlist ─────────────────────────
  const removeFromWishlist = useCallback((productId) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  // ── Toggle wishlist (add if not there, remove if there) ──
  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) return prev.filter((item) => item.id !== product.id);
      return [...prev, product];
    });
  }, []);

  // ── Check if product is in wishlist ─────────────
  const isInWishlist = useCallback(
    (productId) => wishlist.some((item) => item.id === productId),
    [wishlist]
  );

  // ── Move item from wishlist to cart ─────────────
  const moveToCart = useCallback((product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  }, [addToCart, removeFromWishlist]);

  // ── Clear all wishlist ───────────────────────────
  const clearWishlist = useCallback(() => setWishlist([]), []);

  return (
    <WishlistContext.Provider value={{
      wishlist,
      wishlistCount: wishlist.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist,
      moveToCart,
      clearWishlist,
    }}>
      {children}
    </WishlistContext.Provider>
  );
};