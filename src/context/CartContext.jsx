// src/context/CartContext.js
import { createContext, useContext, useState } from "react";

// Create context
const CartContext = createContext();

// Provider component
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart
  const addToCart = (item) => {
    let updatedQuantity = 1;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        // Increase quantity if already in cart
        updatedQuantity = existing.quantity + 1;
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: updatedQuantity} : i
        );
      }
      return [...prev, { ...item, quantity: updatedQuantity }];
    });
    return updatedQuantity; // Return the updated quantity
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  // Update quantity
  const updateQuantity = (id, qty) => {
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i))
    );
  };

  // Clear cart
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Hook to use cart context
export function useCart() {
  return useContext(CartContext);
}
