// src/components/Navbar.jsx - Updated for Professional UI/UX and Full Links
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
// Icons ke liye (Agar react-icons installed hai)
import { FaShoppingCart, FaUser, FaLeaf, FaSearch } from 'react-icons/fa'; 
// import { useCart } from '../content/CartContext'; // Context Path aapka 'content' hi hai (image_af0e18.png)

import './Navbar.css';

export default function Navbar() {
    // const { cartItems } = useCart(); 
    // const cartCount = cartItems?.reduce((acc, item) => acc + item.quantity, 0) || 0;
    const cartCount = 0; // Testing ke liye 0
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            {/* 1. Logo and Main Links */}
            <div className="nav-main-section">
                <Link to="/" className="logo-btn">
                    <FaLeaf style={{ color: '#00aa55', marginRight: '5px' }} /> {/* Fresh Green Logo */}
                    Fruit <span style={{ color: '#ff6600' }}>mStore</span>
                </Link>

                <ul className="nav-links">
                    <li><Link to="/" className={`nav-btn ${isActive('/') ? 'active' : ''}`}>Home</Link></li>
                    <li><Link to="/products" className={`nav-btn ${isActive('/products') ? 'active' : ''}`}>Products</Link></li>
                </ul>
            </div>

            {/* 2. Search and Action Icons */}
            <div className="nav-actions">
                {/* Search Bar Placeholder (Optional) */}
                <div className="search-box">
                    <FaSearch className="search-icon" />
                    <input type="text" placeholder="Search products..." />
                </div>
                
                {/* User/Admin Mock Login (Requirement: Role-based access) */}
                <button className="nav-btn icon-btn">
                    <FaUser />
                </button>

                {/* Cart Icon (Requirement: Cart Management) */}
                <Link to="/cart" className={`nav-btn cart-btn ${isActive('/cart') ? 'active' : ''}`}>
                    <FaShoppingCart className="cart-icon" />
                    {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                </Link>

                {/* Checkout Button (Requirement: Order Placement Workflow) */}
                <Link to="/checkout" className={`btn btn-primary checkout-nav-btn ${isActive('/checkout') ? 'active' : ''}`}>
                    Checkout
                </Link>
            </div>
        </nav>
    );
}