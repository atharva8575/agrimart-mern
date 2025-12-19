import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();
await connectDB();

await Product.deleteMany();

await Product.insertMany([
  {
    name: "Organic Wheat Seeds",
    price: 299,
    unit: "per kg",
    category: "Seeds",
    description: "High yield organic wheat seeds",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae",
    stock: 100
  },
  {
    name: "NPK Fertilizer",
    price: 850,
    unit: "50kg bag",
    category: "Fertilizers",
    description: "Balanced fertilizer for crops",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae",
    stock: 50
  },
   {
    name: "NPK Fertilizer",
    price: 850,
    unit: "50kg bag",
    category: "Fertilizers",
    description: "Balanced fertilizer for crops",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae",
    stock: 50
  }
]);

console.log("✅ Products seeded");
process.exit();
