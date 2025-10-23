import mongoose from "mongoose";

const productSchema = mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  description: String,
  image: String,
  soldCount: { type: Number, default: 0 },
});

export default mongoose.model("Product", productSchema);
