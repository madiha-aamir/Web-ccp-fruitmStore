// src/components/ProductCard.jsx
import React from "react";
import { useCart } from "../content/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    // 🚀 Silent add: directly add to cart
    addToCart(product);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p className="price">Rs {product.price}</p>

      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  );
}
