import { createContext, useState, useCallback } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((item) => {
    setCart((prev) => {
      console.log('Adding to cart:', item); // Debug log
      const existingItem = prev.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        // Update quantity if item exists
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: item.quantity || cartItem.quantity + 1 }
            : cartItem
        );
      }
      // Add new item with quantity from input or default to 1
      return [...prev, { ...item, quantity: item.quantity || 1 }];
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => {
      console.log('Removing item with ID:', itemId); // Debug log
      return prev.filter((cartItem) => cartItem.id !== itemId);
    });
  }, []);

  const value = { cart, addToCart, removeFromCart };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};  