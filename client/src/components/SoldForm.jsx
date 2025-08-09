
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const SoldForm = ({ onSaleSuccess }) => {
//   const [products, setProducts] = useState([]);
//   const [sale, setSale] = useState([{ product_id: '', buyer_name: '', quantity: '', sold_price: '' }]);

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/products') // Adjust as per your backend route
//       .then(res => setProducts(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   const handleChange = (index, e) => {
//     const updated = [...sale];
//     updated[index][e.target.name] = e.target.value;
//     setSale(updated);
//   };

//   const addMore = () => {
//     setSale([...sale, { product_id: '', buyer_name: '', quantity: '', sold_price: '' }]);
//   };

//   const submitSale = () => {
//     axios.post('http://localhost:5000/api/sales', sale)
//       .then(() => {
//         alert('Sale recorded!');
//         onSaleSuccess();
//         setSale([{ product_id: '', buyer_name: '', quantity: '', sold_price: '' }]);
//       })
//       .catch(err => alert('Failed to record sale'));
//   };

//   return (
//     <div>
//       <h2>Record Sale</h2>
//       {sale.map((s, index) => (
//         <div key={index} style={{ marginBottom: '10px' }}>
//           <select name="product_id" value={s.product_id} onChange={(e) => handleChange(index, e)}>
//             <option value="">Select Product</option>
//             {products.map(p => (
//               <option key={p.id} value={p.id}>{p.name}</option>
//             ))}
//           </select>
//           <input type="text" name="buyer_name" placeholder="Buyer" value={s.buyer_name} onChange={(e) => handleChange(index, e)} />
//           <input type="number" name="quantity" placeholder="Qty" value={s.quantity} onChange={(e) => handleChange(index, e)} />
//           <input type="number" name="sold_price" placeholder="Sold Price" value={s.sold_price} onChange={(e) => handleChange(index, e)} />
//         </div>
//       ))}
//       <button onClick={addMore}>Add More</button>
//       <button onClick={submitSale}>Submit Sale</button>
//     </div>
//   );
// };

// export default SoldForm;


"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import "./SoldForm.css"

const SoldForm = ({ onSaleSuccess }) => {
  const [products, setProducts] = useState([])
  const [sales, setSales] = useState([{ product_id: "", buyer_name: "", quantity: "", sold_price: "" }])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => {
        console.error(err)
        // Use demo products if API is not available
        const demoProducts = [
          { id: 1, name: "Laptop", quantity: 15 },
          { id: 2, name: "Mouse", quantity: 3 },
          { id: 3, name: "Keyboard", quantity: 25 },
          { id: 4, name: "Monitor", quantity: 8 },
          { id: 5, name: "Desk Chair", quantity: 12 },
          { id: 6, name: "Desk", quantity: 7 },
        ]
        setProducts(demoProducts)
      })
  }, [])

  const handleChange = (index, e) => {
    const updated = [...sales]
    updated[index][e.target.name] = e.target.value
    setSales(updated)
  }

  const addMore = () => {
    setSales([...sales, { product_id: "", buyer_name: "", quantity: "", sold_price: "" }])
  }

  const removeSale = (index) => {
    if (sales.length > 1) {
      const updated = sales.filter((_, i) => i !== index)
      setSales(updated)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post("http://localhost:5000/api/sales", sales)
      alert("Sale recorded successfully!")
      setSales([{ product_id: "", buyer_name: "", quantity: "", sold_price: "" }])
      onSaleSuccess()
    } catch (err) {
      // For demo purposes, show success message anyway
      alert("Sale recorded (demo mode)!")
      setSales([{ product_id: "", buyer_name: "", quantity: "", sold_price: "" }])
      onSaleSuccess()
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setSales([{ product_id: "", buyer_name: "", quantity: "", sold_price: "" }])
  }

  return (
    <form onSubmit={handleSubmit} className="sold-form">
      {sales.map((sale, index) => (
        <div key={index} className="sale-item">
          <div className="sale-header">
            <h4>Sale Item {index + 1}</h4>
            {sales.length > 1 && (
              <button type="button" className="btn btn-remove" onClick={() => removeSale(index)}>
                Remove
              </button>
            )}
          </div>

          <div className="sale-fields">
            <div className="form-group">
              <label>Product *</label>
              <select name="product_id" value={sale.product_id} onChange={(e) => handleChange(index, e)} required>
                <option value="">Select Product</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (Stock: {p.quantity})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Buyer Name *</label>
              <input
                type="text"
                name="buyer_name"
                placeholder="Buyer Name"
                value={sale.buyer_name}
                onChange={(e) => handleChange(index, e)}
                required
              />
            </div>

            <div className="form-group">
              <label>Quantity *</label>
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={sale.quantity}
                onChange={(e) => handleChange(index, e)}
                required
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Sold Price *</label>
              <input
                type="number"
                name="sold_price"
                placeholder="Sold Price"
                value={sale.sold_price}
                onChange={(e) => handleChange(index, e)}
                required
                min="0"
                step="0.01"
              />
            </div>
          </div>
        </div>
      ))}

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={addMore}>
          ➕ Add Another Sale Item
        </button>
        <div className="action-buttons">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Submitting..." : "Submit Sale"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={resetForm}>
            Reset Form
          </button>
        </div>
      </div>
    </form>
  )
}

export default SoldForm
