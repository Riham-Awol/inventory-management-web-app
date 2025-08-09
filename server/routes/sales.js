// const express = require('express');
// const router = express.Router();

// const { 
//     sellProducts 
// } = require('../controllers/soldController');


// router.post('/', sellProducts);
// module.exports = router;

const express = require('express');
const router = express.Router();
const {
  recordSale,
  getSalesHistory,
  getTotalProfit
} = require('../controllers/salesController');

router.post('/', recordSale); // POST /api/sales
router.get('/', getSalesHistory); // GET /api/sales
router.get('/profit', getTotalProfit); // GET /api/sales/profit

module.exports = router;



