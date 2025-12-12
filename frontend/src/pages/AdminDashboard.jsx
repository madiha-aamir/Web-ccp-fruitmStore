// src/pages/AdminDashboard.jsx - Final, Clean Code

import React, { useEffect, useState } from 'react';
import './AdminDashboard.css';

const initialFormState = {
    name: '',
    description: '',
    price: 0,
    imageURL: '',
    category: 'Fruit',
};

// ✅ Component name changed to AdminDashboard
export default function AdminDashboard() { 
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [formData, setFormData] = useState(initialFormState);
    const [isEditing, setIsEditing] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await fetch("/api/products");
            if (!response.ok) throw new Error("Failed to fetch products for Admin");
            const data = await response.json();
            setProducts(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'number' ? parseFloat(value) : value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const method = isEditing ? 'PUT' : 'POST';
        const url = isEditing ? `/api/products/${formData._id}` : '/api/products';

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error(`Failed to ${isEditing ? 'update' : 'add'} product`);

            await fetchProducts(); 
            resetForm(); 

        } catch (err) {
            console.error('Submission Error:', err);
            alert(`Error: ${err.message}`);
        }
    };

    const handleEdit = (product) => {
        setFormData(product);
        setIsEditing(true);
        setIsFormVisible(true);
        window.scrollTo(0, 0); 
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) return;

        try {
            const response = await fetch(`/api/products/${id}`, {
                method: 'DELETE',
            });

            if (!response.ok) throw new Error('Failed to delete product');

            await fetchProducts();
            
        } catch (err) {
            console.error('Deletion Error:', err);
            alert(`Error: ${err.message}`);
        }
    };
    
    const resetForm = () => {
        setFormData(initialFormState);
        setIsEditing(false);
        setIsFormVisible(false);
    }

    if (loading) return <div className="admin-container"><p>Loading Admin Data...</p></div>;
    if (error) return <div className="admin-container"><p className="error-message">Error: {error}</p></div>;

    return (
        <div className="admin-container">
            <h1>Admin Product Management</h1>
            <p className="subtitle">Create, Read, Update, and Delete Products (CRUD)</p>

            <div className="admin-form-section">
                <button 
                    className="btn btn-add-new" 
                    onClick={() => {
                        setIsFormVisible(!isFormVisible);
                        if(isFormVisible) resetForm();
                    }}
                >
                    {isFormVisible ? 'Hide Form' : '➕ Add New Product'}
                </button>

                {isFormVisible && (
                    <form className="product-form" onSubmit={handleSubmit}>
                        <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
                        
                        <div className="form-grid">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Product Name (e.g., Organic Bananas)"
                                required
                            />
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Price (e.g., 4.5)"
                                step="0.01"
                                required
                            />
                        </div>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Product Description"
                            rows="3"
                            required
                        />
                        <input
                            type="text"
                            name="imageURL"
                            value={formData.imageURL}
                            onChange={handleChange}
                            placeholder="Image URL (e.g., https://example.com/apple.jpg)"
                        />
                         <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="Fruit">Fruit</option>
                            <option value="Vegetable">Vegetable</option>
                            <option value="Other">Other</option>
                        </select>
                        

                        <div className="form-actions">
                            <button type="submit" className={`btn ${isEditing ? 'btn-update' : 'btn-save'}`}>
                                {isEditing ? '💾 Update Product' : '➕ Add Product'}
                            </button>
                            <button type="button" className="btn btn-cancel" onClick={resetForm}>
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            <h2 className="table-title">Current Inventory ({products.length})</h2>
            <div className="product-list-table-container">
                <table className="product-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product._id}>
                                <td>
                                    <img src={product.imageURL || 'placeholder.png'} alt={product.name} className="product-thumb" />
                                </td>
                                <td>{product.name}</td>
                                <td>${product.price.toFixed(2)}</td>
                                <td>{product.category}</td>
                                <td>
                                    <button className="btn btn-edit" onClick={() => handleEdit(product)}>Edit</button>
                                    <button className="btn btn-delete" onClick={() => handleDelete(product._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}