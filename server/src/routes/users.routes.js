import { Router } from "express";
import UserController from "../controllers/user.controller.js";

const r = Router();

r.get("/", UserController.list);
r.get("/:id", UserController.get);
r.post("/", UserController.create);
r.put("/:id", UserController.update);
r.delete("/:id", UserController.delete);

export default r;
