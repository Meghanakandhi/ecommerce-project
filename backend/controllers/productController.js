import Product from "../models/productModel.js";

// List all products
export const listProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// Get product by ID
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else res.status(404).json({ message: "Product not found" });
};

// Get recommended products
export const getRecommendations = async (req, res) => {
  const popularProducts = await Product.find().sort({ soldCount: -1 }).limit(5);
  res.json(popularProducts);
};

// Create a product (admin only)
export const createProduct = async (req, res) => {
  const { name, price, category, image, description } = req.body;
  const product = new Product({ name, price, category, image, description });
  await product.save();
  res.status(201).json(product);
};

// Update product (admin only)
export const updateProduct = async (req, res) => {
  const prod = await Product.findById(req.params.id);
  if (!prod) return res.status(404).json({ message: "Product not found" });

  prod.name = req.body.name ?? prod.name;
  prod.price = req.body.price ?? prod.price;
  prod.category = req.body.category ?? prod.category;
  prod.image = req.body.image ?? prod.image;
  prod.description = req.body.description ?? prod.description;
  await prod.save();
  res.json(prod);
};

// Delete product (admin only)
export const deleteProduct = async (req, res) => {
  const prod = await Product.findById(req.params.id);
  if (!prod) return res.status(404).json({ message: "Product not found" });
  await prod.deleteOne();
  res.json({ message: "Product deleted" });
};
