
import { useState, useEffect, useMemo } from "react";
import { useSearchParams }  from "react-router-dom";
import ProductCard          from "../components/ProductCard";
import { SkeletonGrid }     from "../components/SkeletonCard";
import useProducts          from "../hooks/useProducts";
import useSearch            from "../hooks/useSearch";

// ── Sort options ───────────────────────────────────
const SORT_OPTIONS = [
  { value: "",             label: "Default"           },
  { value: "price-asc",   label: "Price: Low → High" },
  { value: "price-desc",  label: "Price: High → Low" },
  { value: "rating-desc", label: "Top Rated"         },
  { value: "name-asc",    label: "Name: A → Z"       },
  { value: "name-desc",   label: "Name: Z → A"       },
];

// ── Category list ──────────────────────────────────
const CATEGORIES = [
  "all","smartphones","laptops","fragrances","skincare",
  "groceries","home-decoration","furniture","tops",
  "womens-dresses","mens-watches","womens-watches",
  "mens-shoes","womens-shoes","mens-shirts","sunglasses",
];

const ITEMS_PER_PAGE = 12;

// ═══════════════════════════════════════════════════
const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL params
  const urlSearch = searchParams.get("search") || "";
  const urlCat    = searchParams.get("cat")    || "all";
  const urlSort   = searchParams.get("sort")   || "";

  // Local state
  const [activeCat,  setActiveCat]  = useState(urlCat);
  const [sort,       setSort]       = useState(urlSort);
  const [page,       setPage]       = useState(1);
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [minRating,  setMinRating]  = useState(0);
  const [showFilter, setShowFilter] = useState(false);

  // Fetch products
  const { products, loading, error } = useProducts({ limit: 100 });

  // Search hook — searches across all fetched products
  const { query, setQuery, results: searchResults } = useSearch(products);

  // Sync URL search param to search hook
  useEffect(() => {
    if (urlSearch) setQuery(urlSearch);
  }, [urlSearch]);

  // Sync URL cat param
  useEffect(() => {
    setActiveCat(urlCat);
    setPage(1);
  }, [urlCat]);

  // ── Filter + Sort products ─────────────────────
  const filtered = useMemo(() => {
    let list = query ? searchResults : products;

    // Category filter
    if (activeCat && activeCat !== "all") {
      list = list.filter(p => {
        const cat = typeof p.category === "string"
          ? p.category
          : p.category?.slug || p.category?.name || "";
        return cat === activeCat;
      });
    }

    // Price range filter
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Rating filter
    if (minRating > 0) {
      list = list.filter(p => p.rating >= minRating);
    }

    // Sort
    const sorted = [...list];
    switch (sort) {
      case "price-asc":   sorted.sort((a,b) => a.price  - b.price);  break;
      case "price-desc":  sorted.sort((a,b) => b.price  - a.price);  break;
      case "rating-desc": sorted.sort((a,b) => b.rating - a.rating); break;
      case "name-asc":    sorted.sort((a,b) => a.title.localeCompare(b.title)); break;
      case "name-desc":   sorted.sort((a,b) => b.title.localeCompare(a.title)); break;
      default: break;
    }
    return sorted;
  }, [products, searchResults, query, activeCat, priceRange, minRating, sort]);

  // ── Pagination ─────────────────────────────────
  const totalPages  = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated   = filtered.slice((page-1)*ITEMS_PER_PAGE, page*ITEMS_PER_PAGE);

  // Update URL when filters change
  const updateURL = (cat, s) => {
    const params = {};
    if (cat && cat !== "all") params.cat = cat;
    if (s) params.sort = s;
    if (query) params.search = query;
    setSearchParams(params);
  };

  const handleCat = (cat) => {
    setActiveCat(cat);
    setPage(1);
    updateURL(cat, sort);
  };

  const handleSort = (val) => {
    setSort(val);
    setPage(1);
    updateURL(activeCat, val);
  };

  const clearFilters = () => {
    setActiveCat("all");
    setSort("");
    setPriceRange([0, 2000]);
    setMinRating(0);
    setQuery("");
    setPage(1);
    setSearchParams({});
  };

  return (
    <div style={s.page}>

      {/* ── PAGE HEADER ── */}
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.pageTitle}>All Products</h1>
          <p style={s.pageSubtitle}>
            {loading ? "Loading..." : `${filtered.length} products found`}
            {query && ` for "${query}"`}
            {activeCat !== "all" && ` in "${activeCat}"`}
          </p>
        </div>
        {/* Mobile filter toggle */}
        <button style={s.filterToggle} onClick={() => setShowFilter(f => !f)}>
          🔧 Filters
        </button>
      </div>

      <div style={s.layout}>

        {/* ══════════════════════════════════════
            SIDEBAR FILTERS
        ══════════════════════════════════════ */}
        <aside style={{ ...s.sidebar, display: showFilter ? "block" : undefined }}>

          {/* Search */}
          <div style={s.filterBlock}>
            <h4 style={s.filterTitle}>🔍 Search</h4>
            <input
              type="text"
              value={query}
              onChange={e => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search products..."
              style={s.searchInput}
              aria-label="Search products"
            />
          </div>

          {/* Category */}
          <div style={s.filterBlock}>
            <h4 style={s.filterTitle}>📦 Category</h4>
            <div style={s.catList}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  style={{
                    ...s.catBtn,
                    background: activeCat === cat ? "#6c63ff" : "transparent",
                    color: activeCat === cat ? "#fff" : "var(--dark)",
                    borderColor: activeCat === cat ? "#6c63ff" : "var(--border)",
                  }}
                  onClick={() => handleCat(cat)}
                >
                  {cat === "all" ? "All Categories" : cat.replace(/-/g," ")}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div style={s.filterBlock}>
            <h4 style={s.filterTitle}>💰 Price Range</h4>
            <div style={s.priceDisplay}>
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
            <input
              type="range" min={0} max={2000}
              value={priceRange[1]}
              onChange={e => { setPriceRange([0, +e.target.value]); setPage(1); }}
              style={s.rangeInput}
              aria-label="Maximum price"
            />
          </div>

          {/* Rating Filter */}
          <div style={s.filterBlock}>
            <h4 style={s.filterTitle}>⭐ Min Rating</h4>
            {[0, 3, 3.5, 4, 4.5].map(r => (
              <button
                key={r}
                style={{
                  ...s.ratingBtn,
                  background: minRating === r ? "#6c63ff" : "transparent",
                  color: minRating === r ? "#fff" : "var(--dark)",
                  borderColor: minRating === r ? "#6c63ff" : "var(--border)",
                }}
                onClick={() => { setMinRating(r); setPage(1); }}
              >
                {r === 0 ? "All Ratings" : `${r}★ & above`}
              </button>
            ))}
          </div>

          {/* Clear filters */}
          <button style={s.clearBtn} onClick={clearFilters}>
            🗑 Clear All Filters
          </button>
        </aside>

        {/* ══════════════════════════════════════
            PRODUCT GRID + SORT
        ══════════════════════════════════════ */}
        <div style={s.main}>

          {/* Sort + results count bar */}
          <div style={s.toolbar}>
            <span style={s.count}>
              Showing {paginated.length} of {filtered.length} products
            </span>
            <select
              value={sort}
              onChange={e => handleSort(e.target.value)}
              style={s.sortSelect}
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Error state */}
          {error && (
            <div style={s.error}>
              <div style={s.errorIcon}>⚠️</div>
              <h3>Failed to load products</h3>
              <p>{error}</p>
            </div>
          )}

          {/* Loading skeleton */}
          {loading && <SkeletonGrid count={12} />}

          {/* No results */}
          {!loading && !error && filtered.length === 0 && (
            <div style={s.empty}>
              <div style={s.emptyIcon}>🔍</div>
              <h3 style={s.emptyTitle}>No products found</h3>
              <p style={s.emptySub}>Try adjusting your search or filters</p>
              <button style={s.clearBtn2} onClick={clearFilters}>
                Clear Filters
              </button>
            </div>
          )}

          {/* Product grid */}
          {!loading && !error && paginated.length > 0 && (
            <div className="prod-grid">
              {paginated.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          {/* ── Pagination ── */}
          {!loading && totalPages > 1 && (
            <div style={s.pagination}>
              {/* Prev button */}
              <button
                style={{ ...s.pageBtn, opacity: page === 1 ? .4 : 1 }}
                onClick={() => { setPage(p => Math.max(1, p-1)); window.scrollTo(0,0); }}
                disabled={page === 1}
              >
                ←
              </button>

              {/* Page numbers */}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(n => n === 1 || n === totalPages || Math.abs(n - page) <= 1)
                .reduce((acc, n, i, arr) => {
                  if (i > 0 && n - arr[i-1] > 1) acc.push("...");
                  acc.push(n);
                  return acc;
                }, [])
                .map((n, i) =>
                  n === "..." ? (
                    <span key={`dots-${i}`} style={s.dots}>...</span>
                  ) : (
                    <button
                      key={n}
                      style={{
                        ...s.pageBtn,
                        background: page === n ? "#6c63ff" : "var(--card)",
                        color: page === n ? "#fff" : "var(--dark)",
                        borderColor: page === n ? "#6c63ff" : "var(--border)",
                      }}
                      onClick={() => { setPage(n); window.scrollTo(0,0); }}
                    >
                      {n}
                    </button>
                  )
                )
              }

              {/* Next button */}
              <button
                style={{ ...s.pageBtn, opacity: page === totalPages ? .4 : 1 }}
                onClick={() => { setPage(p => Math.min(totalPages, p+1)); window.scrollTo(0,0); }}
                disabled={page === totalPages}
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Styles ─────────────────────────────────────────
const s = {
  page:       { padding: "24px" },
  pageHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px", flexWrap: "wrap", gap: "12px" },
  pageTitle:  { fontSize: "1.6rem", fontWeight: 800, color: "var(--dark)" },
  pageSubtitle:{ fontSize: ".85rem", color: "var(--muted)", marginTop: "4px" },
  filterToggle:{ display: "none", background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "9px 16px", fontSize: ".85rem", fontWeight: 600, cursor: "pointer" },
  layout:     { display: "grid", gridTemplateColumns: "230px 1fr", gap: "24px", alignItems: "start" },

  // Sidebar
  sidebar:    { background: "var(--card)", borderRadius: "12px", padding: "18px", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", position: "sticky", top: "80px" },
  filterBlock:{ marginBottom: "22px", paddingBottom: "18px", borderBottom: "1px solid var(--border)" },
  filterTitle:{ fontSize: ".88rem", fontWeight: 700, color: "var(--dark)", marginBottom: "12px" },
  searchInput:{ width: "100%", padding: "9px 12px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--input-bg)", color: "var(--dark)", fontSize: ".85rem" },
  catList:    { display: "flex", flexDirection: "column", gap: "6px" },
  catBtn:     { padding: "7px 10px", borderRadius: "7px", border: "1px solid", fontSize: ".78rem", cursor: "pointer", textAlign: "left", textTransform: "capitalize", transition: "all .2s" },
  priceDisplay:{ display: "flex", justifyContent: "space-between", fontSize: ".8rem", color: "var(--muted)", marginBottom: "8px" },
  rangeInput: { width: "100%", accentColor: "#6c63ff" },
  ratingBtn:  { display: "block", width: "100%", padding: "7px 10px", borderRadius: "7px", border: "1px solid", fontSize: ".78rem", cursor: "pointer", textAlign: "left", marginBottom: "6px", transition: "all .2s" },
  clearBtn:   { width: "100%", background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: "8px", padding: "9px", fontSize: ".82rem", fontWeight: 600, cursor: "pointer", marginTop: "8px" },

  // Main
  main:       {},
  toolbar:    { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px", flexWrap: "wrap", gap: "10px" },
  count:      { fontSize: ".85rem", color: "var(--muted)" },
  sortSelect: { padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--card)", color: "var(--dark)", fontSize: ".85rem", cursor: "pointer" },

  // Error / Empty
  error:      { textAlign: "center", padding: "60px 20px" },
  errorIcon:  { fontSize: "3rem", marginBottom: "12px" },
  empty:      { textAlign: "center", padding: "60px 20px" },
  emptyIcon:  { fontSize: "3.5rem", marginBottom: "14px" },
  emptyTitle: { fontSize: "1.2rem", fontWeight: 700, color: "var(--dark)", marginBottom: "8px" },
  emptySub:   { fontSize: ".88rem", color: "var(--muted)", marginBottom: "18px" },
  clearBtn2:  { background: "#6c63ff", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 24px", fontSize: ".88rem", fontWeight: 600, cursor: "pointer" },

  // Pagination
  pagination: { display: "flex", justifyContent: "center", alignItems: "center", gap: "6px", padding: "28px 0", flexWrap: "wrap" },
  pageBtn:    { width: "38px", height: "38px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--card)", color: "var(--dark)", fontSize: ".85rem", fontWeight: 500, cursor: "pointer", transition: "all .2s", display: "flex", alignItems: "center", justifyContent: "center" },
  dots:       { color: "var(--muted)", fontSize: ".85rem", padding: "0 4px" },
};

export default Products;