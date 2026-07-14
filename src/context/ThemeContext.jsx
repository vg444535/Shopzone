// ═══════════════════════════════════════════════════
// src/context/ThemeContext.jsx
// PURPOSE: Global dark/light mode state
// ═══════════════════════════════════════════════════

import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
};

export const ThemeProvider = ({ children }) => {

  // Load saved theme from localStorage
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("shopzone_theme") === "dark";
  });

  // Apply dark class to <body> and save to localStorage
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("shopzone_theme", dark ? "dark" : "light");
  }, [dark]);

  const toggleTheme = () => setDark((d) => !d);

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};