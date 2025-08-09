

// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const SalesHistory = ({ refresh }) => {
//   const [sales, setSales] = useState([]);
//   const [profit, setProfit] = useState(0);
//   const [loading, setLoading] = useState(true);
  
//   useEffect(() => {
//     axios.get('http://localhost:5000/api/sales')
//       .then(res => setSales(res.data))
//       .catch(err => console.error(err));

//     axios.get('http://localhost:5000/api/sales/profit')
//       .then(res => setProfit(res.data.total_profit || 0))
//       .catch(err => console.error(err));
//   },  [refresh]);




// //   if (loading) return <p>Loading sales...</p>;

//   return (
//     <div>
//       <h2>Sales History</h2>
//       <p><strong>Total Profit:</strong> ${profit}</p>
//       <table border="1" cellPadding="5">
//         <thead>
//           <tr>
//             <th>Product</th>
//             <th>Buyer</th>
//             <th>Qty</th>
//             <th>Sold Price</th>
//             <th>Sold At</th>
//           </tr>
//         </thead>
//         <tbody>
//           {sales.map((s, i) => (
//             <tr key={i}>
//               <td>{s.product_name}</td>
//               <td>{s.buyer_name}</td>
//               <td>{s.quantity}</td>
//               <td>{s.sold_price}</td>
//               <td>{new Date(s.sold_at).toLocaleString()}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default SalesHistory;

"use client"

import { useState, useEffect, useRef } from "react"
import axios from "axios"
import "./SalesHistory.css"

const SalesHistory = ({ refresh, isPreview = false, limit }) => {
  const [sales, setSales] = useState([])
  const [profit, setProfit] = useState(0)
  const [loading, setLoading] = useState(true)
  const chartRef = useRef(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const salesRes = await axios.get("http://localhost:5000/api/sales")
        let salesData = salesRes.data

        if (isPreview && limit) {
          salesData = salesData.slice(0, limit)
        }

        setSales(salesData)

        const profitRes = await axios.get("http://localhost:5000/api/sales/profit")
        setProfit(profitRes.data.total_profit || 0)
      } catch (err) {
        console.error(err)

        
        if (isPreview && limit) {
          salesData = salesData.slice(0, limit)
        }

        setSales(salesData)
        setProfit(3250.75) // Demo profit
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [refresh, isPreview, limit])

  useEffect(() => {
    if (!isPreview && sales.length > 0 && chartRef.current) {
      renderProfitChart()
    }
  }, [sales, isPreview])

  const renderProfitChart = () => {
    const canvas = chartRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    const width = canvas.width
    const height = canvas.height
    const padding = 40
    const chartWidth = width - padding * 2
    const chartHeight = height - padding * 2

    // Group sales by date
    const salesByDate = sales.reduce((acc, sale) => {
      const date = new Date(sale.sold_at).toLocaleDateString()
      if (!acc[date]) {
        acc[date] = {
          date,
          total: 0,
          count: 0,
        }
      }
      acc[date].total += sale.sold_price * sale.quantity
      acc[date].count += sale.quantity
      return acc
    }, {})

    const dailySales = Object.values(salesByDate).sort((a, b) => new Date(a.date) - new Date(b.date))

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, width, height)

    if (dailySales.length === 0) return

    // Get max values for scaling
    const maxTotal = Math.max(...dailySales.map((item) => item.total))

    // Draw axes
    ctx.beginPath()
    ctx.moveTo(padding, padding)
    ctx.lineTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.strokeStyle = "#333"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw bars
    const barWidth = Math.min(40, (chartWidth / dailySales.length) * 0.8)
    const barSpacing = (chartWidth - barWidth * dailySales.length) / (dailySales.length + 1)

    dailySales.forEach((item, index) => {
      const x = padding + barSpacing + (barWidth + barSpacing) * index
      const barHeight = (item.total / maxTotal) * chartHeight
      const y = height - padding - barHeight

      // Draw bar
      ctx.fillStyle = "#333"
      ctx.fillRect(x, y, barWidth, barHeight)

      // Draw date label
      ctx.fillStyle = "#333"
      ctx.font = "10px Arial"
      ctx.textAlign = "center"
      ctx.fillText(item.date, x + barWidth / 2, height - padding + 15)

      // Draw value label
      ctx.fillStyle = "#333"
      ctx.font = "10px Arial"
      ctx.textAlign = "center"
      ctx.fillText(`$${item.total.toFixed(2)}`, x + barWidth / 2, y - 5)
    })

    // Draw title
    ctx.fillStyle = "#333"
    ctx.font = "14px Arial"
    ctx.textAlign = "center"
    ctx.fillText("Daily Sales Revenue", width / 2, 20)
  }

  // Calculate total quantity and stock amount
  const totalSalesQuantity = sales.reduce((sum, item) => sum + Number(item.quantity), 0)
  const totalSaleValue = 500;
  //const totalSaleValue = sales.reduce((sum, item) => sum + Number(sales.quantity * sales.sold_price).toFixed(2), 0)



  if (loading) return <div className="loading">Loading sales...</div>

  return (
    <div className="sales-history">
      {!isPreview && (
        <>
          {/* <div className="profit-summary">
            <div className="profit-card">
              <h3>Total Profit</h3>
              <div className="profit-value">${Number(profit).toFixed(2)}</div>
            </div>
          </div> */}
     <div className="stats-grid">
         <div className="stat-card">
          <h3>Total Sale Quantity</h3>
          <div className="stat-value">{totalSalesQuantity}</div>
        </div>
        <div className="stat-card">
          <h3>Total Sale Amount</h3>
          <div className="profit-value">{totalSaleValue}</div>
        </div>
        <div className="stat-card">
          <h3>Total Profit</h3>
          <div className="profit-value">${Number(profit).toFixed(2)}</div>
        </div>
      </div>


          <div className="chart-container">
            <canvas ref={chartRef} width="800" height="300"></canvas>
          </div>
        </>
      )}

      <div className="table-wrapper">
        {/* <table className="sales-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Buyer</th>
              <th>Quantity</th>
              <th>Sold Price</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale, index) => (
              <tr key={index}>
                <td>{sale.product_name}</td>
                <td>{sale.buyer_name}</td>
                <td>{sale.quantity}</td>
                <td>${sale.sold_price}</td>
                <td>${(sale.quantity * sale.sold_price).toFixed(2)}</td>
                <td>{new Date(sale.sold_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table> */}
        <table className="sales-table">
  <thead>
    <tr>
      <th>NO</th> {/* Added this line for row number */}
      <th>Product</th>
      <th>Buyer</th>
      <th>Quantity</th>
      <th>Sold Price</th>
      <th>Total</th>
      <th>Date</th>
    </tr>
  </thead>
  <tbody>
    {sales.map((sale, index) => (
      <tr key={index}>
        <td>{index + 1}</td> {/* Auto-incrementing row number */}
        <td>{sale.product_name}</td>
        <td>{sale.buyer_name}</td>
        <td>{sale.quantity}</td>
        <td>${sale.sold_price}</td>
        <td>${(sale.quantity * sale.sold_price).toFixed(2)}</td>
        <td>{new Date(sale.sold_at).toLocaleString()}</td>
      </tr>
    ))}
  </tbody>
</table>
      </div>

      {sales.length === 0 && <p className="no-data">No sales recorded yet</p>}
    </div>
  )
}

export default SalesHistory


