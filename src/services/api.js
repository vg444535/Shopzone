
// ═══════════════════════════════════════════════════
// src/services/api.js
// PURPOSE: All API calls in ONE place
// API: https://dummyjson.com
// ═══════════════════════════════════════════════════

const BASE_URL = "https://dummyjson.com";

// ── Helper: handle fetch + errors ──────────────────
const fetchData = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

// ── 1. Get all products (with limit & skip for pagination) ──
export const getProducts = async (limit = 30, skip = 0) => {
  return fetchData(`/products?limit=${limit}&skip=${skip}`);
};

// ── 2. Get single product by ID ──────────────────────
export const getProductById = async (id) => {
  return fetchData(`/products/${id}`);
};

// ── 3. Search products by query ──────────────────────
export const searchProducts = async (query) => {
  return fetchData(`/products/search?q=${encodeURIComponent(query)}`);
};

// ── 4. Get all categories ────────────────────────────
export const getCategories = async () => {
  return fetchData("/products/categories");
};

// ── 5. Get products by category ──────────────────────
export const getProductsByCategory = async (category) => {
  return fetchData(`/products/category/${encodeURIComponent(category)}`);
};

// ── 6. Get products with sorting ─────────────────────
export const getSortedProducts = async (sortBy = "price", order = "asc", limit = 30) => {
  return fetchData(`/products?limit=${limit}&sortBy=${sortBy}&order=${order}`);
};