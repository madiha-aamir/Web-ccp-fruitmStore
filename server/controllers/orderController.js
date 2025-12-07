const Order = require('../models/Order');
const Product = require('../models/Product');

exports.placeOrder = async (req, res) => {
  try {
    const { products, address, paymentMock } = req.body;
    const userId = req.user ? req.user.id : req.body.userId || null;

    if (!products || !products.length) return res.status(400).json({ message: 'No products' });

    let total = 0;
    for (const item of products) {
      const p = await Product.findById(item.product);
      if (!p) return res.status(400).json({ message: `Product ${item.product} not found` });
      total += p.price * item.quantity;
    }

    const order = new Order({
      user: userId,
      products,
      address,
      totalPrice: total,
      paymentMock: paymentMock || 'pending'
    });

    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getOrdersByUser = async (req, res) => {
  try {
    const uid = req.params.userId || (req.user && req.user.id);
    if (!uid) return res.status(400).json({ message: 'User id required' });

    const orders = await Order.find({ user: uid }).populate('products.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('user').populate('products.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
