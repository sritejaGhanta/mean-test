import { Router } from "express";
import ProductController from "../controllers/product.controller.js";
import { uploadProductImage } from "../utils/upload.js";


const r = Router();
r.get("/", ProductController.list);
r.get("/:id", ProductController.get);
r.post("/", uploadProductImage.single("image"), ProductController.create);
r.put("/:id",uploadProductImage.single("image"), ProductController.update);
r.delete("/:id", ProductController.delete);
export default r;
