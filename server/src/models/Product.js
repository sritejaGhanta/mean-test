import mongoose from "mongoose";
const schema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: String,
    category: { type: String, required: true },
    image: { type: String }, // filename saved under /public/uploads/products
  },
  { timestamps: true },
);
export default mongoose.model("Product", schema);
