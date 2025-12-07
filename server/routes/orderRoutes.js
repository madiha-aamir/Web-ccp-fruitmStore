const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/orderController');

router.post('/', ctrl.placeOrder);
router.get('/user/:userId', ctrl.getOrdersByUser);
router.get('/', ctrl.getAllOrders);

module.exports = router;
