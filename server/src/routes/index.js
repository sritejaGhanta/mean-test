import { Router } from "express";

import authRoutes from "./auth.routes.js";
import productRoutes from "./products.routes.js";
import ordersRoutes from "./orders.routes.js";
import usersRoutes from "./users.routes.js";
import weatherRoutes from "./weather.routes.js";
import { auth } from '../middleware/auth.js';

const r = Router();

r.use("/auth", authRoutes);
r.use("/products", auth, productRoutes);
r.use("/orders", auth, ordersRoutes);
r.use("/users", auth, usersRoutes);
r.use("/weather", weatherRoutes);

export default r;
