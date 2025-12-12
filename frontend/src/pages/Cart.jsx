// src/pages/Cart.jsx - FINAL WORKING CODE

import React from 'react';
import { Link } from 'react-router-dom';
// ✅ Pukka karein ki useCart hook sahi path se import ho raha ho
import { useCart } from '../content/CartContext'; 
import './Cart.css';

export default function Cart() {
    const { 
        cartItems, 
        removeFromCart, 
        updateQuantity, 
        calculateTotal 
    } = useCart();

    const subtotal = calculateTotal();
    const shippingEstimate = 5.00; // Example Shipping Fee
    const orderTotal = subtotal + shippingEstimate;

    // --- Empty Cart View ---
    if (cartItems.length === 0) {
        return (
            <div className="cart-container cart-empty">
                <h1>Your Shopping Cart is Empty</h1>
                <p>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/products" className="btn-checkout" style={{ width: 'auto', display: 'inline-block', margin: '20px auto' }}>
                    Go to Products
                </Link>
            </div>
        );
    }

    // --- Full Cart View ---
    return (
        <div className="cart-container">
            <h1>Your Shopping Cart</h1>
            <div className="cart-layout">
                
                {/* 1. Cart Items List (Left Side) */}
                <div className="cart-items">
                    
                    <div className="cart-header">
                        <span style={{ width: '40%' }}>PRODUCT</span>
                        <span style={{ width: '15%' }}>PRICE</span>
                        <span style={{ width: '20%' }}>QUANTITY</span>
                        <span style={{ width: '15%' }}>SUBTOTAL</span>
                        <span style={{ width: '10%', textAlign: 'center' }}>REMOVE</span>
                    </div>

                    {cartItems.map((item) => (
                        <div key={item._id} className="cart-item-row">
                            
                            {/* Product Info */}
                            <div className="cart-product-info" style={{ width: '40%' }}>
                                <img src={item.imageURL || 'placeholder.png'} alt={item.name} />
                                <span>{item.name}</span>
                            </div>
                            
                            {/* Price */}
                            <span style={{ width: '15%' }}>${item.price.toFixed(2)}</span>
                            
                            {/* Quantity Controls */}
                            <div className="quantity-control" style={{ width: '20%' }}>
                                <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                            </div>
                            
                            {/* Item Subtotal */}
                            <span style={{ width: '15%' }}>${(item.price * item.quantity).toFixed(2)}</span>
                            
                            {/* Remove Button */}
                            <span style={{ width: '10%', textAlign: 'center' }}>
                                <button 
                                    className="remove-btn" 
                                    onClick={() => removeFromCart(item._id)}
                                >
                                    X
                                </button>
                            </span>
                        </div>
                    ))}
                </div>

                {/* 2. Order Summary (Right Side) */}
                <div className="cart-summary">
                    <h2>Order Summary</h2>
                    
                    <div className="summary-detail">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="summary-detail">
                        <span>Shipping Estimate</span>
                        <span>${shippingEstimate.toFixed(2)}</span>
                    </div>

                    <div className="summary-total">
                        <span>Order Total</span>
                        <span>${orderTotal.toFixed(2)}</span>
                    </div>

                    {/* Checkout Button (Alignment CSS se control hoga) */}
                    <Link to="/checkout" className="btn-checkout">
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
}