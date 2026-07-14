import { lazy, Suspense } from "react";
import { Routes, Route }  from "react-router-dom";

// ── Lazy load all pages (code splitting) ───────────
const Home           = lazy(() => import("../pages/Home"));
const Products       = lazy(() => import("../pages/Products"));
const ProductDetails = lazy(() => import("../pages/ProductDetails"));
const Cart           = lazy(() => import("../pages/Cart"));
const Wishlist       = lazy(() => import("../pages/Wishlist"));
const Checkout       = lazy(() => import("../pages/Checkout"));
const OrderSuccess   = lazy(() => import("../pages/OrderSuccess"));
const Login          = lazy(() => import("../pages/Login"));
const Register       = lazy(() => import("../pages/Register"));
const Profile        = lazy(() => import("../pages/Profile"));
const NotFound       = lazy(() => import("../pages/NotFound"));

// ── Loading fallback ───────────────────────────────
const PageLoader = () => (
  <div style={{
    display:"flex", alignItems:"center", justifyContent:"center",
    minHeight:"60vh", flexDirection:"column", gap:"16px"
  }}>
    <div style={{
      width:"48px", height:"48px",
      border:"4px solid #e5e7eb",
      borderTop:"4px solid #6c63ff",
      borderRadius:"50%",
      animation:"spin .8s linear infinite"
    }} />
    <p style={{ color:"#6b7280", fontSize:".9rem" }}>Loading...</p>
    <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
  </div>
);

// ── All Routes ─────────────────────────────────────
const AppRoutes = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route path="/"               element={<Home />}           />
      <Route path="/products"       element={<Products />}       />
      <Route path="/products/:id"   element={<ProductDetails />} />
      <Route path="/cart"           element={<Cart />}           />
      <Route path="/wishlist"       element={<Wishlist />}       />
      <Route path="/checkout"       element={<Checkout />}       />
      <Route path="/order-success"  element={<OrderSuccess />}   />
      <Route path="/login"          element={<Login />}          />
      <Route path="/register"       element={<Register />}       />
      <Route path="/profile"        element={<Profile />}        />
      <Route path="*"               element={<NotFound />}       />
    </Routes>
  </Suspense>
);

export default AppRoutes;














