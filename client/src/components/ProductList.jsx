

// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const ProductList = ({ refresh, onEdit }) => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const fetchProducts = async () => {
//     setLoading(true);
//     try {
//       const res = await axios.get('http://localhost:5000/api/products');
//       setProducts(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setError(err.message || 'Error fetching products');
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, [refresh]);

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this product?')) return;

//     try {
//       await axios.delete(`http://localhost:5000/api/products/${id}`);
//       fetchProducts(); // Refresh list
//     } catch (err) {
//       alert('Error deleting product');
//     }
//   };

//   if (loading) return <p>Loading products...</p>;
//   if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

//   return (
//     <div>
//       <h2>Inventory</h2>
//       {products.length === 0 ? (
//         <p>No products found</p>
//       ) : (
//         <ul style={{ listStyle: 'none', padding: 0 }}>
//           {products.map(product => (
//             <li key={product.id} style={{ border: '1px solid #ccc', marginBottom: 10, padding: 10 }}>
//               <strong>{product.name}</strong>{' '}
//               {product.quantity < 5 && <span style={{ color: 'red' }}>(Low Stock!)</span>}
//               <br />
//               Description: {product.description || '-'}<br />
//               Quantity: {product.quantity}<br />
//               Price: ${product.price}
//               <br />
//               <button onClick={() => onEdit(product)} style={{ marginRight: 10 }}>Edit</button>
//               <button onClick={() => handleDelete(product.id)} style={{ color: 'red' }}>Delete</button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default ProductList;

"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import "./ProductList.css"

const ProductList = ({ refresh, onEdit, isPreview = false, limit }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await axios.get("http://localhost:5000/api/products")
      let data = res.data
      if (isPreview && limit) {
        data = data.slice(0, limit)
      }
      setProducts(data)
      setLoading(false)
    } catch (err) {
      console.error(err)

      
      
      if (isPreview && limit) {
        data = data.slice(0, limit)
      }
      setProducts(data)
      setError("Using demo data - Backend server not available")
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [refresh])

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`)
      alert("Product deleted successfully")
      fetchProducts()
    } catch (err) {
      // For demo purposes, just remove from local state
      setProducts(products.filter((p) => p.id !== id))
      alert("Product deleted (demo mode)")
    }
  }

  // Calculate total quantity and stock amount
  const totalQuantity = products.reduce((sum, item) => sum + Number(item.quantity), 0)
  const totalStockValue = products.reduce((sum, item) => sum + item.quantity * item.price, 0)



  if (loading) return <div className="loading">Loading products...</div>
  if (error && !isPreview) return <div className="error">Error: {error}</div>

  return (
    <div className="product-list">
      <div className="stats-grid">
        
      <div className="stat-card">
          <h3>Total Quantity</h3>
          <div className="stat-value">{totalQuantity}</div>
        </div>
        <div className="stat-card">
          <h3>Total Stock Amount</h3>
          <div className="profit-value">${Number(totalStockValue).toFixed(2)}</div>
        </div>
      </div>

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                  <th>NO</th> 
                <th>Name</th>
                <th>Description</th>
                {/* <th>Category</th> */}
                <th>Quantity</th>
                <th>Price</th>
                {!isPreview && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                   <td>{product.id }</td>
                  <td>
                    <strong>{product.name}</strong>
                    {product.quantity < 5 && <span className="low-stock-badge">Low Stock!</span>}
                  </td>
                  <td>{product.description || "-"}</td>
                  {/* <td>{product.category || "-"}</td> */}
                  <td>
                    <span
                      className={`quantity ${product.quantity < 5 ? "low" : product.quantity < 20 ? "medium" : "high"}`}
                    >
                      {product.quantity}
                    </span>
                  </td>
                  <td>${product.price}</td>
                  {!isPreview && (
                    <td>
                      <div className="action-buttons">
                        <button className="btn btn-primary" onClick={() => onEdit(product)}>
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => {
                            if (window.confirm("Are you sure you want to delete this product?")) {
                              handleDelete(product.id)
                            }
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default ProductList
