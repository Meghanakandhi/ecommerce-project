import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes for user authentication and profile management
app.use("/api/users", userRoutes);

// Routes to manage products with admin checks inside productRoutes
app.use("/api/products", productRoutes);

// Routes to manage orders (user protect middleware inside)
app.use("/api/orders", orderRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Optional: Global error handling middleware can be added here if needed
