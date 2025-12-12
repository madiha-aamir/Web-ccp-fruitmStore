// src/pages/ProductList.jsx
import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import "./ProductList.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) throw new Error("Failed to fetch products");

        const data = await response.json();

        // Ensure data is a valid array
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Loading UI
  if (loading) {
    return (
      <div className="loading-text">
        <p>Loading products...</p>
      </div>
    );
  }

  // Error UI
  if (error) {
    return (
      <div className="error-text">
        <p>Error: {error}</p>
      </div>
    );
  }

  // No products UI
  if (products.length === 0) {
    return (
      <div className="no-products-text">
        <p>No products available.</p>
      </div>
    );
  }

  return (
    <div className="product-list-page">
      <h1 className="product-list-title">Our Products</h1>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
