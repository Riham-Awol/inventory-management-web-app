// "use client"

// import { useEffect, useRef } from "react"
// import "./Dashboard.css"

// const Dashboard = ({ stats, onViewProducts, onViewSales }) => {
//   const salesChartRef = useRef(null)
//   const categoryChartRef = useRef(null)

//   useEffect(() => {
//     if (stats.monthlySales && stats.monthlySales.length > 0) {
//       renderSalesChart()
//     }

//     if (stats.categoryData && stats.categoryData.length > 0) {
//       renderCategoryChart()
//     }
//   }, [stats])

//   const renderSalesChart = () => {
//     const canvas = salesChartRef.current
//     if (!canvas) return

//     const ctx = canvas.getContext("2d")
//     const width = canvas.width
//     const height = canvas.height
//     const padding = 40
//     const chartWidth = width - padding * 2
//     const chartHeight = height - padding * 2

//     // Clear canvas
//     ctx.clearRect(0, 0, width, height)

//     // Get max values for scaling
//     const maxSales = Math.max(...stats.monthlySales.map((item) => item.sales))
//     const maxProfit = Math.max(...stats.monthlySales.map((item) => item.profit))

//     // Draw background
//     ctx.fillStyle = "#ffffff"
//     ctx.fillRect(0, 0, width, height)

//     // Draw axes
//     ctx.beginPath()
//     ctx.moveTo(padding, padding)
//     ctx.lineTo(padding, height - padding)
//     ctx.lineTo(width - padding, height - padding)
//     ctx.strokeStyle = "#333"
//     ctx.lineWidth = 2
//     ctx.stroke()

//     // Draw sales line
//     ctx.beginPath()
//     stats.monthlySales.forEach((item, index) => {
//       const x = padding + (index * chartWidth) / (stats.monthlySales.length - 1)
//       const y = height - padding - (item.sales / maxSales) * chartHeight
//       if (index === 0) {
//         ctx.moveTo(x, y)
//       } else {
//         ctx.lineTo(x, y)
//       }
//     })
//     ctx.strokeStyle = "#333"
//     ctx.lineWidth = 3
//     ctx.stroke()

//     // Draw profit line
//     ctx.beginPath()
//     stats.monthlySales.forEach((item, index) => {
//       const x = padding + (index * chartWidth) / (stats.monthlySales.length - 1)
//       const y = height - padding - (item.profit / maxProfit) * chartHeight
//       if (index === 0) {
//         ctx.moveTo(x, y)
//       } else {
//         ctx.lineTo(x, y)
//       }
//     })
//     ctx.strokeStyle = "#777"
//     ctx.lineWidth = 3
//     ctx.stroke()

//     // Draw x-axis labels
//     ctx.fillStyle = "#333"
//     ctx.font = "12px Arial"
//     ctx.textAlign = "center"
//     stats.monthlySales.forEach((item, index) => {
//       const x = padding + (index * chartWidth) / (stats.monthlySales.length - 1)
//       ctx.fillText(item.month, x, height - padding + 20)
//     })

//     // Draw legend
//     ctx.fillStyle = "#333"
//     ctx.fillRect(width - 120, 20, 15, 15)
//     ctx.fillStyle = "#333"
//     ctx.textAlign = "left"
//     ctx.fillText("Sales", width - 100, 32)

//     ctx.fillStyle = "#777"
//     ctx.fillRect(width - 120, 45, 15, 15)
//     ctx.fillStyle = "#333"
//     ctx.fillText("Profit", width - 100, 57)
//   }

//   const renderCategoryChart = () => {
//     const canvas = categoryChartRef.current
//     if (!canvas) return

//     const ctx = canvas.getContext("2d")
//     const width = canvas.width
//     const height = canvas.height
//     const centerX = width / 2
//     const centerY = height / 2
//     const radius = Math.min(centerX, centerY) - 40

//     // Clear canvas
//     ctx.clearRect(0, 0, width, height)

//     // Draw background
//     ctx.fillStyle = "#ffffff"
//     ctx.fillRect(0, 0, width, height)

//     // Calculate total value
//     const total = stats.categoryData.reduce((sum, item) => sum + item.value, 0)

//     // Draw pie chart
//     let startAngle = 0
//     const colors = ["#333", "#777", "#aaa", "#ddd"]

//     stats.categoryData.forEach((item, index) => {
//       const sliceAngle = (2 * Math.PI * item.value) / total

//       ctx.beginPath()
//       ctx.moveTo(centerX, centerY)
//       ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle)
//       ctx.closePath()

//       ctx.fillStyle = colors[index % colors.length]
//       ctx.fill()

//       // Draw label
//       const labelAngle = startAngle + sliceAngle / 2
//       const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7)
//       const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7)

//       ctx.fillStyle = "#fff"
//       ctx.font = "bold 12px Arial"
//       ctx.textAlign = "center"
//       ctx.textBaseline = "middle"
//       ctx.fillText(item.category, labelX, labelY)

//       startAngle += sliceAngle
//     })

//     // Draw legend
//     let legendY = 30
//     stats.categoryData.forEach((item, index) => {
//       ctx.fillStyle = colors[index % colors.length]
//       ctx.fillRect(width - 150, legendY, 15, 15)

//       ctx.fillStyle = "#333"
//       ctx.font = "12px Arial"
//       ctx.textAlign = "left"
//       ctx.fillText(`${item.category}: $${item.value.toFixed(2)}`, width - 130, legendY + 12)

//       legendY += 25
//     })
//   }

//   return (
//     <div className="dashboard-content">
//       <h2>Dashboard Overview</h2>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <h3>Total Products</h3>
//           <div className="stat-value">{stats.totalProducts}</div>
//         </div>
//         <div className="stat-card">
//           <h3>Low Stock Items</h3>
//           <div className="stat-value low-stock">{stats.lowStockProducts}</div>
//         </div>
//         <div className="stat-card">
//           <h3>Total Sales</h3>
//           <div className="stat-value">{stats.totalSales}</div>
//         </div>
//         <div className="stat-card">
//           <h3>Total Profit</h3>
//           <div className="stat-value profit">${Number(stats.totalProfit).toFixed(2)}</div>
//         </div>
//       </div>

//       <div className="chart-grid">
//         <div className="chart-container">
//           <div className="chart-header">
//             <h3>Monthly Sales & Profit</h3>
//             <button onClick={onViewSales} className="link-button">
//               View Details
//             </button>
//           </div>
//           <canvas ref={salesChartRef} width="800" height="300"></canvas>
//         </div>

//         <div className="chart-container">
//           <div className="chart-header">
//             <h3>Sales by Category</h3>
//             <button onClick={onViewProducts} className="link-button">
//               View Products
//             </button>
//           </div>
//           <canvas ref={categoryChartRef} width="800" height="300"></canvas>
//         </div>
//       </div>

//       <div className="preview-grid">
//         <div className="preview-card">
//           <div className="card-header">
//             <h3>Recent Products</h3>
//             <button onClick={onViewProducts} className="link-button">
//               View All
//             </button>
//           </div>
//           <div className="preview-content">
//             <table className="preview-table">
//               <thead>
//                 <tr>
//                   <th>Name</th>
//                   <th>Quantity</th>
//                   <th>Price</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>Laptop</td>
//                   <td>15</td>
//                   <td>$999.99</td>
//                 </tr>
//                 <tr>
//                   <td>Mouse</td>
//                   <td>3</td>
//                   <td>$29.99</td>
//                 </tr>
//                 <tr>
//                   <td>Keyboard</td>
//                   <td>25</td>
//                   <td>$79.99</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <div className="preview-card">
//           <div className="card-header">
//             <h3>Recent Sales</h3>
//             <button onClick={onViewSales} className="link-button">
//               View All
//             </button>
//           </div>
//           <div className="preview-content">
//             <table className="preview-table">
//               <thead>
//                 <tr>
//                   <th>Product</th>
//                   <th>Buyer</th>
//                   <th>Amount</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr>
//                   <td>Laptop</td>
//                   <td>John Doe</td>
//                   <td>$999.99</td>
//                 </tr>
//                 <tr>
//                   <td>Mouse</td>
//                   <td>Jane Smith</td>
//                   <td>$29.99</td>
//                 </tr>
//                 <tr>
//                   <td>Keyboard</td>
//                   <td>Bob Johnson</td>
//                   <td>$79.99</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Dashboard

"use client"

import { useEffect, useRef } from "react"
import "./Dashboard.css"
import ProductList from "./ProductList" // Import ProductList for preview
import SalesHistory from "./SalesHistory" // Import SalesHistory for preview

const Dashboard = ({ stats, onViewProducts, onViewSales }) => {
  const salesChartRef = useRef(null)
  const categoryChartRef = useRef(null)

  useEffect(() => {
    if (stats.monthlySales && stats.monthlySales.length > 0) {
      renderMonthlySalesBarChart()
    }

    if (stats.categoryData && stats.categoryData.length > 0) {
      renderCategoryPieChart()
    }
  }, [stats])

  const renderMonthlySalesBarChart = () => {
    const canvas = salesChartRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    const width = canvas.width
    const height = canvas.height
    const padding = 40
    const chartWidth = width - padding * 2
    const chartHeight = height - padding * 2

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, width, height)

    // Get max sales for scaling
    const maxSales = Math.max(...stats.monthlySales.map((item) => item.sales))

    // Draw axes
    ctx.beginPath()
    ctx.moveTo(padding, padding)
    ctx.lineTo(padding, height - padding)
    ctx.lineTo(width - padding, height - padding)
    ctx.strokeStyle = "#333"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw bars
    const barWidth = Math.min(40, (chartWidth / stats.monthlySales.length) * 0.6)
    const barSpacing = (chartWidth - barWidth * stats.monthlySales.length) / (stats.monthlySales.length + 1)

    stats.monthlySales.forEach((item, index) => {
      const x = padding + barSpacing + (barWidth + barSpacing) * index
      const barHeight = (item.sales / maxSales) * chartHeight
      const y = height - padding - barHeight

      // Draw bar
      ctx.fillStyle = "#333"
      ctx.fillRect(x, y, barWidth, barHeight)

      // Draw month label
      ctx.fillStyle = "#333"
      ctx.font = "12px Arial"
      ctx.textAlign = "center"
      ctx.fillText(item.month, x + barWidth / 2, height - padding + 20)

      // Draw sales value label
      ctx.fillStyle = "#333"
      ctx.font = "10px Arial"
      ctx.textAlign = "center"
      ctx.fillText(item.sales.toString(), x + barWidth / 2, y - 5)
    })

    // Draw title
    ctx.fillStyle = "#333"
    ctx.font = "14px Arial"
    ctx.textAlign = "center"
    ctx.fillText("Monthly Sales", width / 2, 20)
  }

  const renderCategoryPieChart = () => {
    const canvas = categoryChartRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    const width = canvas.width
    const height = canvas.height
    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(centerX, centerY) - 40

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, width, height)

    // Calculate total value
    const total = stats.categoryData.reduce((sum, item) => sum + item.value, 0)

    // Draw pie chart
    let startAngle = 0
    const colors = ["#333", "#777", "#aaa", "#ddd"] // Black and white shades

    stats.categoryData.forEach((item, index) => {
      const sliceAngle = (2 * Math.PI * item.value) / total

      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle)
      ctx.closePath()

      ctx.fillStyle = colors[index % colors.length]
      ctx.fill()

      // Draw label
      const labelAngle = startAngle + sliceAngle / 2
      const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7)
      const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7)

      ctx.fillStyle = "#fff"
      ctx.font = "bold 12px Arial"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(item.category, labelX, labelY)

      startAngle += sliceAngle
    })

    // Draw legend
    let legendY = 30
    ctx.fillStyle = "#333"
    ctx.font = "12px Arial"
    ctx.textAlign = "left"
    stats.categoryData.forEach((item, index) => {
      ctx.fillStyle = colors[index % colors.length]
      ctx.fillRect(width - 150, legendY, 15, 15)

      ctx.fillStyle = "#333"
      ctx.fillText(`${item.category}: $${item.value.toFixed(2)}`, width - 130, legendY + 12)

      legendY += 25
    })

    // Draw title
    ctx.fillStyle = "#333"
    ctx.font = "14px Arial"
    ctx.textAlign = "center"
    ctx.fillText("Sales by Category", width / 2, 20)
  }

  return (
    <div className="dashboard-content">
      <h2>Dashboard Overview</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Products</h3>
          <div className="stat-value">{stats.totalProducts}</div>
        </div>
        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <div className="stat-value low-stock">{stats.lowStockProducts}</div>
        </div>
        <div className="stat-card">
          <h3>Total Sales</h3>
          <div className="stat-value">{stats.totalSales}</div>
        </div>
        <div className="stat-card">
          <h3>Total Profit</h3>
          <div className="stat-value profit">${Number(stats.totalProfit).toFixed(2)}</div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-container">
          <div className="chart-header">
            <h3>Monthly Sales</h3>
            <button onClick={onViewSales} className="link-button">
              View Details
            </button>
          </div>
          <canvas ref={salesChartRef} width="600" height="300"></canvas>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3>Sales by Category</h3>
            <button onClick={onViewProducts} className="link-button">
              View Products
            </button>
          </div>
          <canvas ref={categoryChartRef} width="600" height="300"></canvas>
        </div>
      </div>

      <div className="preview-grid">
        <div className="preview-card">
          <div className="card-header">
            <h3>Recent Products</h3>
            <button onClick={onViewProducts} className="link-button">
              View All
            </button>
          </div>
          {/* Using ProductList for actual preview */}
          <ProductList isPreview={true} limit={3} refresh={0} onEdit={() => {}} />
        </div>

        <div className="preview-card">
          <div className="card-header">
            <h3>Recent Sales</h3>
            <button onClick={onViewSales} className="link-button">
              View All
            </button>
          </div>
          {/* Using SalesHistory for actual preview */}
          <SalesHistory isPreview={true} limit={3} refresh={0} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard
