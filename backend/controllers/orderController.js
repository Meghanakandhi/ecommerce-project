import Order from "../models/orderModel.js";

export const createOrder = async (req, res) => {
  const { orderItems, totalPrice } = req.body;
  try {
    const order = new Order({
      user: req.user.id,
      orderItems,
      totalPrice,
    });
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrdersByUser = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate('orderItems.product');
  res.json(orders);
};
