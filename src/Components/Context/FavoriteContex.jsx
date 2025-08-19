import { createContext, useEffect, useState } from "react";

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favorite, setFavorite] = useState([]);

  // Load from localStorage on first render
 useEffect(() => {
  try {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorite(saved);
  } catch (error) {
    console.error("Failed to load favorites from localStorage:", error);
  }
}, []);

useEffect(() => {
  try {
    localStorage.setItem("favorites", JSON.stringify(favorite));
  } catch (error) {
    console.error("Failed to save favorites to localStorage:", error);
  }
}, [favorite]);

  const toggleFavorite = (item) => {
    setFavorite((prev) => {
      if (prev.some((fav) => fav.id === item.id)) {
        // remove
        return prev.filter((fav) => fav.id !== item.id);
      } else {
        // add
        return [...prev, item];
      }
    });
  };

  return (
    <FavoriteContext.Provider value={{ favorite, toggleFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
};
