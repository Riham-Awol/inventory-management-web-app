// // controllers/soldController.js
// const db = require('../db');

// const sellProducts = async (req, res) => {
//   const sales = req.body.sales; // array of sold products

//   try {
//     for (let sale of sales) {
//       const { productId, productName, buyerName, quantity, salePrice } = sale;

//       // Insert into sold_products
//       await db.promise().query(
//         'INSERT INTO sold_products (productId, productName, buyerName, quantity, salePrice) VALUES (?, ?, ?, ?, ?)',
//         [productId, productName, buyerName, quantity, salePrice]
//       );

//       // Reduce quantity in products table
//       await db.promise().query(
//         'UPDATE products SET quantity = quantity - ? WHERE id = ?',
//         [quantity, productId]
//       );
//     }

//     res.status(201).json({ message: 'Products sold successfully' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Error selling products' });
//   }
// };

// module.exports = { sellProducts };

// const db = require('../db');

// const sellProducts = async (req, res) => {
//   const sales = req.body.sales;

//   try {
//     for (let sale of sales) {
//       const { productId, productName, buyerName, quantity, salePrice } = sale;

//       await db.promise().query(
//         'INSERT INTO sold_products (productId, productName, buyerName, quantity, salePrice) VALUES (?, ?, ?, ?, ?)',
//         [productId, productName, buyerName, quantity, salePrice]
//       );

//       await db.promise().query(
//         'UPDATE products SET quantity = quantity - ? WHERE id = ?',
//         [quantity, productId]
//       );
//     }

//     res.status(201).json({ message: 'Products sold successfully' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Error selling products' });
//   }
// };

// module.exports = { sellProducts };

// const db = require('../db');

// // Record a sale and update inventory
// exports.recordSale = (req, res) => {
//   const sales = req.body;

//   const values = sales.map(s => [s.product_id, s.buyer_name, s.quantity, s.sold_price]);

//   db.query(
//     'INSERT INTO sold_products (product_id, buyer_name, quantity, sold_price) VALUES ?',
//     [values],
//     (err) => {
//       if (err) return res.status(500).json(err);
       

//       // Decrement inventory
//       sales.forEach(s => {
//         db.query('UPDATE products SET quantity = quantity - ? WHERE id = ?', [s.quantity, s.product_id]);
//       });

//       res.status(201).json({ message: 'Sale recorded and inventory updated.' });
//     }
//   );
// };

// // Fetch all sales
// exports.getSalesHistory = (req, res) => {
//   db.query(`
//     SELECT sp.*, p.name AS product_name
//     FROM sold_products sp
//     JOIN products p ON sp.product_id = p.id
//     ORDER BY sp.sold_at DESC
//   `, (err, results) => {
//     if (err) return res.status(500).json(err);
//     res.json(results);
//   });
// };

// // Calculate total profit
// exports.getTotalProfit = (req, res) => {
//   db.query(`
//     SELECT 
//       SUM((sp.sold_price - p.price) * sp.quantity) AS total_profit
//     FROM sold_products sp
//     JOIN products p ON sp.product_id = p.id
//   `, (err, results) => {
//     if (err) return res.status(500).json(err);
//     res.json(results[0]);
//   });
// };


// const db = require('../db');

// // Record a sale
// exports.recordSale = (req, res) => {
//   const sales = req.body; // array of sold items

//   const values = sales.map(s => [s.product_id, s.buyer_name, s.quantity, s.sold_price]);

//   db.query(
//     'INSERT INTO sold_products (product_id, buyer_name, quantity, sold_price) VALUES ?',
//     [values],
//     (err) => {
//       if (err) return res.status(500).json({ error: 'Failed to record sale', details: err });

//       // After inserting into sold_products, update product quantities
//       const updatePromises = sales.map((s) =>
//         new Promise((resolve, reject) => {
//           db.query(
//             'UPDATE products SET quantity = quantity - ? WHERE id = ?',
//             [s.quantity, s.product_id],
//             (err) => {
//               if (err) reject(err);
//               else resolve();
//             }
//           );
//         })
//       );

//       Promise.all(updatePromises)
//         .then(() => res.status(201).json({ message: 'Sale recorded and inventory updated.' }))
//         .catch((err) => res.status(500).json({ error: 'Inventory update failed', details: err }));
//     }
//   );
// };

// // Get sales history
// exports.getSalesHistory = (req, res) => {
//   db.query(`
//     SELECT sp.*, p.name AS product_name, p.price AS original_price
//     FROM sold_products sp
//     JOIN products p ON sp.product_id = p.id
//     ORDER BY sp.sold_at DESC
//   `, (err, results) => {
//     if (err) return res.status(500).json({ error: 'Failed to fetch sales history', details: err });
//     res.json(results);
//   });
// };

// // Calculate total profit
// // exports.getTotalProfit = (req, res) => {
// //   db.query(`
// //     SELECT 
// //       SUM((sp.sold_price - p.price) * sp.quantity) AS total_profit
// //     FROM sold_products sp
// //     JOIN products p ON sp.product_id = p.id
// //   `, (err, results) => {
// //     if (err) return res.status(500).json({ error: 'Failed to calculate total profit', details: err });
// //     res.json(results[0]);
// //   });
// // };
// exports.getTotalProfit = (req, res) => {
//   db.query(`
//     SELECT 
//       SUM((sp.sold_price - p.price) * sp.quantity) AS total_profit
//     FROM sold_products sp
//     JOIN products p ON sp.product_id = p.id
//   `, (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
    
//     const total = results[0]?.total_profit || 0;
//     res.json({ total_profit: total });
//   });
// };

// // (Optional) Track low stock or reorder alerts
// exports.getLowStock = (req, res) => {
//   const threshold = req.query.threshold || 5; // Default threshold is 5

//   db.query(`
//     SELECT id, name, quantity
//     FROM products
//     WHERE quantity <= ?
//   `, [threshold], (err, results) => {
//     if (err) return res.status(500).json({ error: 'Failed to fetch low stock items', details: err });
//     res.json(results);
//   });
// };




const db = require('../db');

// Record a sale and update inventory
exports.recordSale = (req, res) => {
  const sales = req.body; // Array of { product_id, buyer_name, quantity, sold_price }

  const values = sales.map(s => [s.product_id, s.buyer_name, s.quantity, s.sold_price]);

  db.query(
    'INSERT INTO sold_products (product_id, buyer_name, quantity, sold_price) VALUES ?',
    [values],
    (err, result) => {
      if (err) return res.status(500).json({ error: 'Failed to record sale', details: err });

      // Update inventory for each sold product
      sales.forEach(sale => {
        db.query(
          'UPDATE products SET quantity = quantity - ? WHERE id = ?',
          [sale.quantity, sale.product_id],
          (err) => {
            if (err) console.error('Inventory update failed:', err);
          }
        );
      });

      return res.status(201).json({ message: 'Sale recorded and inventory updated.' });
    }
  );
};

// Get sales history
exports.getSalesHistory = (req, res) => {
  db.query(`
    SELECT sp.*, p.name AS product_name
    FROM sold_products sp
    JOIN products p ON sp.product_id = p.id
    ORDER BY sp.sold_at DESC
  `, (err, results) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch sales history', details: err });
    res.json(results);
  });
};

// Get total profit
exports.getTotalProfit = (req, res) => {
  db.query(`
    SELECT SUM((sp.sold_price - p.price) * sp.quantity) AS total_profit
    FROM sold_products sp
    JOIN products p ON sp.product_id = p.id
  `, (err, results) => {
    if (err) return res.status(500).json({ error: 'Failed to calculate profit', details: err });
    res.json(results[0]);
  });
};

exports.getLowStock = (req, res) => {
  const threshold = req.query.threshold || 5; // Default threshold is 5

  db.query(`
    SELECT id, name, quantity
    FROM products
    WHERE quantity <= ?
  `, [threshold], (err, results) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch low stock items', details: err });
    res.json(results);
  });
};

