// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const ProductForm =({ onSubmit, selectedProduct, clearSelection }) => {
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [quantity, setQuantity] = useState('');
//   const [price, setPrice] = useState('');

//   useEffect(() => {
//     if (selectedProduct) {
//       setName(selectedProduct.name);
//       setDescription(selectedProduct.description || '');
//       setQuantity(selectedProduct.quantity);
//       setPrice(selectedProduct.price);
//     } else {
//       setName('');
//       setDescription('');
//       setQuantity('');
//       setPrice('');
//     }
//   }, [selectedProduct]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const product = {
//       name,
//       description,
//       quantity: Number(quantity),
//       price: Number(price),
//     };

//     try {
//       if (selectedProduct) {
//         // Update product
//         await axios.put(`http://localhost:5000/api/products/${selectedProduct.id}`, product);
//       } else {
//         // Add product
//         await axios.post('http://localhost:5000/api/products', product);
//       }

//       onSubmit(); // Trigger refresh
//       clearSelection();
//       return; // Explicit return after successful submission
//     } catch (err) {
//       alert(err.response?.data?.message || err.message || 'An error occurred.');
//       return; // Return even on failure for clarity
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
//       <h3>{selectedProduct ? 'Edit Product' : 'Add Product'}</h3>
//       <input
//         placeholder="Name"
//         value={name}
//         onChange={e => setName(e.target.value)}
//         required
//         style={{ display: 'block', marginBottom: 10 }}
//       />
//       <textarea
//         placeholder="Description"
//         value={description}
//         onChange={e => setDescription(e.target.value)}
//         style={{ display: 'block', marginBottom: 10 }}
//       />
//       <input
//         type="number"
//         placeholder="Quantity"
//         value={quantity}
//         onChange={e => setQuantity(e.target.value)}
//         required
//         style={{ display: 'block', marginBottom: 10 }}
//       />
//       <input
//         type="number"
//         step="0.01"
//         placeholder="Price"
//         value={price}
//         onChange={e => setPrice(e.target.value)}
//         required
//         style={{ display: 'block', marginBottom: 10 }}
//       />
//       <button type="submit">{selectedProduct ? 'Update' : 'Add'}</button>
//       {selectedProduct && (
//         <button type="button" onClick={clearSelection} style={{ marginLeft: 10 }}>
//           Cancel
//         </button>
//       )}
//     </form>
//   );
// }
// export default ProductForm;

"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import "./ProductForm.css"

const ProductForm = ({ onSubmit, selectedProduct, clearSelection }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    quantity: "",
    price: "",
    category: "",
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (selectedProduct) {
      setFormData(selectedProduct)
    } else {
      setFormData({
        name: "",
        description: "",
        quantity: "",
        price: "",
        category: "",
      })
    }
  }, [selectedProduct])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (selectedProduct) {
        // Update existing product
        await axios.put(`http://localhost:5000/api/products/${selectedProduct.id}`, formData)
        alert("Product updated successfully")
      } else {
        // Create new product
        await axios.post("http://localhost:5000/api/products", formData)
        alert("Product added successfully")
      }
      setFormData({
        name: "",
        description: "",
        quantity: "",
        price: "",
        category: "",
      })
      clearSelection()
      onSubmit()
    } catch (err) {
      // Handle API errors
      alert("Error saving product")
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setFormData({
      name: "",
      description: "",
      quantity: "",
      price: "",
      category: "",
    })
    clearSelection()
  }

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div className="form-group">
        <label htmlFor="name">Product Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Enter product name"
        />
      </div>

      {/* <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter product description"
          rows={3}
        />
      </div> */}

      <div className="form-group">
        <label htmlFor="description">Category</label>
        <select id="description" name="description" value={formData.description} onChange={handleChange}>
          <option value="">Select Category</option>
          <option value="Front">Front</option>
          <option value="Left side Front">Left side Front</option>
          <option value="Right Side Front">Right Side Front</option>
          <option value="Left side Back">Left side Back</option>
          <option value="Right Side Back">Right Side Back</option>
          <option value="Back">Back</option>
          <option value="Frame">Frame</option>
          <option value="Micah">Micah</option>
          <option value="Machine">Machine</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="quantity">Quantity *</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
            min="0"
            placeholder="Enter quantity"
          />
        </div>

        <div className="form-group">
          <label htmlFor="price">Price *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            placeholder="Enter price"
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving..." : selectedProduct ? "Update Product" : "Add Product"}
        </button>
        {selectedProduct && (
          <button type="button" className="btn btn-secondary" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default ProductForm
