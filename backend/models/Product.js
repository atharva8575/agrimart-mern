import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    unit: { type: String, default: "" },
    category: { type: String, required: true },
    description: { type: String },
    image: { type: String }, // URL (later from uploads/cloud)
    stock: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
