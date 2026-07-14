// ═══════════════════════════════════════════════════
// src/hooks/useProducts.js
// PURPOSE: Reusable hook to fetch products
// USAGE:   const { products, loading, error } = useProducts()
// ═══════════════════════════════════════════════════

import { useState, useEffect, useCallback } from "react";
import {
  getProducts,
  getProductsByCategory,
  searchProducts,
  getSortedProducts,
} from "../services/api";

const useProducts = (options = {}) => {
  const {
    category = null,   // filter by category
    query = "",        // search query
    sortBy = null,     // sort field e.g "price"
    order = "asc",     // "asc" or "desc"
    limit = 30,        // how many products
    skip = 0,          // for pagination
  } = options;

  const [products, setProducts]   = useState([]);
  const [total, setTotal]         = useState(0);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let data;

      if (query) {
        // Search mode
        data = await searchProducts(query);
      } else if (category) {
        // Category filter mode
        data = await getProductsByCategory(category);
      } else if (sortBy) {
        // Sort mode
        data = await getSortedProducts(sortBy, order, limit);
      } else {
        // Default — all products
        data = await getProducts(limit, skip);
      }

      setProducts(data.products || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message || "Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, query, sortBy, order, limit, skip]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, total, loading, error, refetch: fetchProducts };
};

export default useProducts;