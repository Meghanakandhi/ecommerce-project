import express from "express";
import {
  listProducts,
  getProductById,
  getRecommendations,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public user routes
router.get("/", listProducts);
router.get("/:id", getProductById);
router.get("/recommendations", getRecommendations);

// Admin-only routes
router.post("/", protect, isAdmin, createProduct);      // Add a product
router.put("/:id", protect, isAdmin, updateProduct);    // Edit a product
router.delete("/:id", protect, isAdmin, deleteProduct); // Delete a product

export default router;
