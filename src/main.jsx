// // ═══════════════════════════════════════════════════
// // src/main.jsx
// // PURPOSE: App entry point — wraps everything with
// //          Router + all Context Providers
// // ═══════════════════════════════════════════════════

// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";

// import { ThemeProvider }    from "./context/ThemeContext";
// import { CartProvider }     from "./context/CartContext";
// import { WishlistProvider } from "./context/WishlistContext";

// import App from "./App";
// import "./styles/global.css";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     {/* BrowserRouter — enables React Router throughout the app */}
//     <BrowserRouter>

//       {/* ThemeProvider — dark/light mode available everywhere */}
//       <ThemeProvider>

//         {/* CartProvider — cart state available everywhere */}
//         <CartProvider>

//           {/* WishlistProvider — wishlist state available everywhere */}
//           {/* NOTE: Must be INSIDE CartProvider because it uses useCart */}
//           <WishlistProvider>

//             <App />

//           </WishlistProvider>
//         </CartProvider>
//       </ThemeProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// );
// src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ToastProvider } from "./components/Toast";

import App from "./App";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <CartProvider>
          <WishlistProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </WishlistProvider>
        </CartProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);