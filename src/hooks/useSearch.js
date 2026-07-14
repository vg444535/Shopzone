// ═══════════════════════════════════════════════════
// src/hooks/useSearch.js
// PURPOSE: Reusable search hook with debounce
// USAGE:   const { query, setQuery, results } = useSearch(products)
// ═══════════════════════════════════════════════════

import { useState, useEffect, useMemo } from "react";

const useSearch = (products = []) => {
  const [query, setQuery]       = useState("");
  const [debouncedQ, setDebouncedQ] = useState("");

  // Debounce — wait 300ms after user stops typing
  // This avoids filtering on every single keystroke
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQ(query), 300);
    return () => clearTimeout(timer); // cleanup on next keystroke
  }, [query]);

  // Filter products based on debounced query
  // useMemo → only recalculates when products or query changes
  const results = useMemo(() => {
    if (!debouncedQ.trim()) return products;

    const q = debouncedQ.toLowerCase();
    return products.filter((p) => {
      const title    = p.title?.toLowerCase()    || "";
      const brand    = p.brand?.toLowerCase()    || "";
      const category = typeof p.category === "string"
        ? p.category.toLowerCase()
        : (p.category?.name || p.category?.slug || "").toLowerCase();
      const desc = p.description?.toLowerCase() || "";

      return (
        title.includes(q)    ||
        brand.includes(q)    ||
        category.includes(q) ||
        desc.includes(q)
      );
    });
  }, [products, debouncedQ]);

  return {
    query,
    setQuery,
    results,
    hasQuery: debouncedQ.trim().length > 0,
    resultCount: results.length,
  };
};

export default useSearch;