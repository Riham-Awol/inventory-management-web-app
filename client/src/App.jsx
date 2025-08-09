// import React, { useEffect, useState } from 'react';
// import ProductList from './components/ProductList';
// import ProductForm from './components/ProductForm';
// import SoldForm from './components/SoldForm';
// import SalesHistory from './components/SalesHistory'; // ✅ already imported
  
// function App() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [refreshKey, setRefreshKey] = useState(0);
//   const [selectedProduct, setSelectedProduct] = useState(null);


//   const refresh = () => setRefreshKey(old => old + 1);

//   useEffect(() => {
//     fetch('http://localhost:5000/api/products')
//       .then(res => res.json())
//       .then(data => {
//         setProducts(data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error('Failed to fetch products:', err);
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading products...</p>;
//   if (error) return <p>Error loading products: {error}</p>;

//   return (
//     <div>
//       <h1>Inventory Management</h1>

//       {/* <SoldForm products={products} /> */}
//       <SoldForm  onSaleSuccess={refresh} />
//       {/* <ProductForm setProducts={setProducts} />
//       <ProductList products={products} setProducts={setProducts} /> */}
// <ProductForm
//          onSubmit={refresh}
//         selectedProduct={selectedProduct}
//         clearSelection={() => setSelectedProduct(null)}
//       />
      
     
//       <ProductList
//         refresh={refreshKey}
//         onEdit={product => setSelectedProduct(product)}
//       />
//       <hr />
      
//       <SalesHistory  
//       refresh={refreshKey} /> ✅ Add this line to show sales history
//     </div>
//   );
// }//

// export default App;
"use client"

import { useEffect, useState } from "react"
import ProductList from "./components/ProductList"
import ProductForm from "./components/ProductForm"
import SoldForm from "./components/SoldForm"
import SalesHistory from "./components/SalesHistory"
import Dashboard from "./components/Dashboard"
import "./App.css"

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [activeMenuItem, setActiveMenuItem] = useState("dashboard")
  const [dashboardStats, setDashboardStats] = useState({
    totalProducts: 0,
    lowStockProducts: 0,
    totalProfit: 0,
    totalSales: 0,
    monthlySales: [],
    categoryData: [],
  })

  const refresh = () => setRefreshKey((old) => old + 1)

  useEffect(() => {
    fetchProducts()
    fetchDashboardStats()
  }, [refreshKey])

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products")
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
      }
      const data = await res.json()
      setProducts(data)
      setLoading(false)
    } catch (err) {
      console.error("Failed to fetch products:", err)

      // Use fallback demo data if API is not available
      const demoProducts = [
        {
          id: 1,
          name: "Laptop",
          description: "High-performance laptop",
          quantity: 15,
          price: 999.99,
          category: "Electronics",
        },
        {
          id: 2,
          name: "Mouse",
          description: "Wireless optical mouse",
          quantity: 3,
          price: 29.99,
          category: "Electronics",
        },
        {
          id: 3,
          name: "Keyboard",
          description: "Mechanical keyboard",
          quantity: 25,
          price: 79.99,
          category: "Electronics",
        },
        {
          id: 4,
          name: "Monitor",
          description: "24-inch LED monitor",
          quantity: 8,
          price: 199.99,
          category: "Electronics",
        },
        {
          id: 5,
          name: "Desk Chair",
          description: "Ergonomic office chair",
          quantity: 12,
          price: 249.99,
          category: "Furniture",
        },
        {
          id: 6,
          name: "Desk",
          description: "Standing desk",
          quantity: 7,
          price: 349.99,
          category: "Furniture",
        },
      ]

      setProducts(demoProducts)
      setError("Using demo data - Backend server not available")
      setLoading(false)
    }
  }

  const fetchDashboardStats = async () => {
    try {
      // Try to fetch real data first
      const profitRes = await fetch("http://localhost:5000/api/sales/profit")
      const salesRes = await fetch("http://localhost:5000/api/sales")
      const productsRes = await fetch("http://localhost:5000/api/products")

      if (profitRes.ok && salesRes.ok && productsRes.ok) {
        const profitData = await profitRes.json()
        const salesData = await salesRes.json()
        const productsData = await productsRes.json()

        setDashboardStats({
          totalProducts: productsData.length,
          lowStockProducts: productsData.filter((p) => p.quantity < 5).length,
          totalProfit: profitData.total_profit || 0,
          totalSales: salesData.length,
          monthlySales: generateMonthlySalesData(salesData),
          categoryData: generateCategoryData(productsData),
        })
      } else {
        throw new Error("API not available")
      }
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err)

      // Use demo stats
      setDashboardStats({
        totalProducts: 6,
        lowStockProducts: 1,
        totalProfit: 3250.75,
        totalSales: 28,
        monthlySales: [
          { month: "Jan", sales: 5, profit: 1200 },
          { month: "Feb", sales: 8, profit: 1800 },
          { month: "Mar", sales: 12, profit: 2400 },
          { month: "Apr", sales: 10, profit: 2100 },
          { month: "May", sales: 15, profit: 3000 },
          { month: "Jun", sales: 20, profit: 3800 },
        ],
        categoryData: [
          { category: "Electronics", count: 4, value: 1309.96 },
          { category: "Furniture", count: 2, value: 599.98 },
        ],
      })
    }
  }

  // Helper function to generate monthly sales data
  const generateMonthlySalesData = (salesData) => {
    // In a real app, you would process salesData to generate monthly stats
    // For demo, we'll return mock data
    return [
      { month: "Jan", sales: 5, profit: 1200 },
      { month: "Feb", sales: 8, profit: 1800 },
      { month: "Mar", sales: 12, profit: 2400 },
      { month: "Apr", sales: 10, profit: 2100 },
      { month: "May", sales: 15, profit: 3000 },
      { month: "Jun", sales: 20, profit: 3800 },
    ]
  }

  // Helper function to generate category data
  const generateCategoryData = (productsData) => {
    // In a real app, you would process productsData to generate category stats
    // For demo, we'll return mock data
    return [
      { category: "Electronics", count: 4, value: 1309.96 },
      { category: "Furniture", count: 2, value: 599.98 },
    ]
  }

  const renderContent = () => {
    if (loading) {
      return (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      )
    }

    if (error) {
      return (
        <div className="error-container">
          <p>Error loading products: {error}</p>
        </div>
      )
    }

    switch (activeMenuItem) {
      case "dashboard":
        return (
          <Dashboard
            stats={dashboardStats}
            onViewProducts={() => setActiveMenuItem("products")}
            onViewSales={() => setActiveMenuItem("sales-history")}
          />
        )

      case "add-product":
        return (
          <div className="form-container">
            <div className="form-card">
              <h2>{selectedProduct ? "Edit Product" : "Add New Product"}</h2>
              <ProductForm
                onSubmit={() => {
                  refresh()
                  setActiveMenuItem("products")
                }}
                selectedProduct={selectedProduct}
                clearSelection={() => setSelectedProduct(null)}
              />
            </div>
          </div>
        )

      case "products":
        return (
          <div className="table-container">
            <div className="table-card">
              <h2>Product Inventory</h2>
              <ProductList
                refresh={refreshKey}
                onEdit={(product) => {
                  setSelectedProduct(product)
                  setActiveMenuItem("add-product")
                }}
              />
            </div>
          </div>
        )

      case "record-sale":
        return (
          <div className="form-container">
            <div className="form-card">
              <h2>Record New Sale</h2>
              <SoldForm onSaleSuccess={refresh} />
            </div>
          </div>
        )

      case "sales-history":
        return (
          <div className="table-container">
            <div className="table-card">
              <h2>Sales History & Profit Analysis</h2>
              <SalesHistory refresh={refreshKey} />
            </div>
          </div>
        )

      default:
        return <div>Select a menu item</div>
    }
  }

  return (
    <div className="dashboard-layout">
      <div className="sidebar">
        <div className="logo">
          <h2>Inventory Manager</h2>
        </div>
        <nav className="nav-menu">
          <button
            className={`nav-item ${activeMenuItem === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveMenuItem("dashboard")}
          >
            📊 Dashboard
          </button>
          <button
            className={`nav-item ${activeMenuItem === "add-product" ? "active" : ""}`}
            onClick={() => {
              setActiveMenuItem("add-product")
              if (activeMenuItem !== "add-product") {
                setSelectedProduct(null)
              }
            }}
          >
            ➕ Add Product
          </button>
          <button
            className={`nav-item ${activeMenuItem === "products" ? "active" : ""}`}
            onClick={() => {
              setActiveMenuItem("products")
              setSelectedProduct(null)
            }}
          >
            📦 Products
          </button>
          <button
            className={`nav-item ${activeMenuItem === "record-sale" ? "active" : ""}`}
            onClick={() => setActiveMenuItem("record-sale")}
          >
            🛒 Record Sale
          </button>
          <button
            className={`nav-item ${activeMenuItem === "sales-history" ? "active" : ""}`}
            onClick={() => setActiveMenuItem("sales-history")}
          >
            📈 Sales History
          </button>
        </nav>
      </div>

      <div className="main-content">
        <div className="header">
          <h1>Inventory Management System</h1>
          <div className="user-profile">
            <span>Welcome back, Admin</span>
            <button className="avatar-button">
              <div className="avatar">A</div>
            </button>
          </div>
        </div>

        <div className="content-wrapper">{renderContent()}</div>
      </div>
    </div>
  )
}

export default App
