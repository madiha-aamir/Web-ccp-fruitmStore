import React, { useState, useEffect } from 'react';
import { useCart } from '../content/CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

export default function Checkout() {
  const { cartItems, calculateTotal, setCartItems } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: '', phone: '', address: '', paymentMethod: 'COD' });
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (orderPlaced) {
      const timer = setTimeout(() => navigate('/'), 2000);
      return () => clearTimeout(timer);
    }
  }, [orderPlaced, navigate]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill all fields!");
      return;
    }
    // Mock backend call
    await new Promise(r => setTimeout(r, 1000));
    setCartItems([]);
    setOrderPlaced(true);
  };

  if ((!cartItems || cartItems.length === 0) && !orderPlaced) {
    return (
      <div className="loading">
        <h2>Cart Empty</h2>
        <button className="btn btn-primary" onClick={() => navigate("/products")}>Go to Products</button>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="loading">
        <h2>🎉 Order Placed!</h2>
        <p>Redirecting to Home...</p>
      </div>
    );
  }

  return (
    <div className="checkout-grid">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h2>Checkout</h2>
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
        <div className="payment-block">
          <label>
            <input type="radio" name="paymentMethod" value="COD" checked={formData.paymentMethod==='COD'} onChange={handleChange}/>
            Cash on Delivery
          </label>
          <label>
            <input type="radio" name="paymentMethod" value="Card" checked={formData.paymentMethod==='Card'} onChange={handleChange}/>
            Credit Card (Mock)
          </label>
        </div>
        <h3>Total: Rs {calculateTotal()}</h3>
        <button type="submit" className="btn btn-primary">Place Order</button>
      </form>
    </div>
  );
}
