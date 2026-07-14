// ═══════════════════════════════════════════════════
// src/hooks/useLocalStorage.js
// PURPOSE: Reusable hook to read/write localStorage
// USAGE:   const [value, setValue] = useLocalStorage("key", defaultValue)
// ═══════════════════════════════════════════════════

import { useState, useEffect } from "react";

const useLocalStorage = (key, initialValue) => {

  // Step 1: Read from localStorage or use initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`useLocalStorage read error [${key}]:`, error);
      return initialValue;
    }
  });

  // Step 2: Save to localStorage whenever value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`useLocalStorage write error [${key}]:`, error);
    }
  }, [key, storedValue]);

  // Step 3: Custom setter (works like useState setter)
  const setValue = (value) => {
    try {
      // Allow function as value (same pattern as useState)
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
    } catch (error) {
      console.error(`useLocalStorage setValue error [${key}]:`, error);
    }
  };

  // Step 4: Remove from localStorage
  const removeValue = () => {
    try {
      localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      console.error(`useLocalStorage removeValue error [${key}]:`, error);
    }
  };

  return [storedValue, setValue, removeValue];
};

export default useLocalStorage;