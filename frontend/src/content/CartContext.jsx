// src/content/CartContext.jsx

import React, { createContext, useContext, useState } from "react"; // <-- Maine 'React' add kar diya hai.

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    const exists = cartItems.find(item => item._id === product._id);
    if (exists) {
      setCartItems(cartItems.map(item => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item._id !== productId));
  };

  const updateQuantity = (productId, qty) => {
    if (qty <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item => item._id === productId ? { ...item, quantity: qty } : item));
    }
  };

  const clearCart = () => setCartItems([]);

  const calculateTotal = () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

 // src/content/CartContext.jsx (Aakhri hissa)

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, calculateTotal, setCartItems }}>
      {children}
    </CartContext.Provider>
  );
};

// ✅ CartProvider ko default export bana diya
export default CartProvider; 

// useCart ko named export hi rehne diya
export const useCart = () => useContext(CartContext);