import { Router } from "express";
import OrderController from "../controllers/order.controller.js";

const r = Router();

r.get("/", OrderController.list);
r.get("/:id", OrderController.get);
r.post("/", OrderController.create);
r.put("/:id", OrderController.update);
r.delete("/:id", OrderController.delete);

export default r;
