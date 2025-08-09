const db = require('../db');

exports.getAllProducts = (req, res) => {
  db.query('SELECT * FROM products', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.addProduct = (req, res) => {
  const { name, description, quantity, price } = req.body;
  db.query('INSERT INTO products (name, description, quantity, price) VALUES (?, ?, ?, ?)',
    [name, description, quantity, price],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId });
    });
};

exports.updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, description, quantity, price } = req.body;
  db.query(
    'UPDATE products SET name=?, description=?, quantity=?, price=? WHERE id=?',
    [name, description, quantity, price, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.sendStatus(200);
    }
  );
};

exports.deleteProduct = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM products WHERE id=?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.sendStatus(200);
  });
};
