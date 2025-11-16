import mongoose from "mongoose";
export async function connectMongo(uri) {
  await mongoose.connect("mongodb://localhost:27017/mean_cap");
  console.log("Mongo connected");
}
