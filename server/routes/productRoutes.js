const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', ctrl.getProducts);
router.get('/:id', ctrl.getProduct);

// Admin-only:
router.post('/', protect, adminOnly, ctrl.addProduct);
router.put('/:id', protect, adminOnly, ctrl.updateProduct);
router.delete('/:id', protect, adminOnly, ctrl.deleteProduct);

module.exports = router;
