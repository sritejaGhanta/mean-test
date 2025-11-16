import { Router } from "express";
import LoginController from "../controllers/login.controller.js";
import { auth } from "../middleware/auth.js"
const r = Router();

r.post("/login", LoginController.login);
r.post("/register", LoginController.register);
r.get("/identity", auth, LoginController.identity);

export default r;
