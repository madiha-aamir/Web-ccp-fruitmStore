// src/App.jsx - FINAL WORKING CODE (Default Export Fix)

import React from "react";
import { Routes, Route } from "react-router-dom"; 

// Component Imports
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ProductList from "./pages/ProductList.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";

// ✅ CRITICAL FIX: CartProvider ko BINA CURLY BRACES ke import karein
// Kyunki humne CartContext.jsx mein 'export default' use kiya hai.
import CartProvider from "./content/CartContext.jsx"; 

import AdminDashboard from "./pages/AdminDashboard.jsx"; 

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/admin" element={<AdminDashboard />} /> 
      </Routes>
    </CartProvider>
  );
}