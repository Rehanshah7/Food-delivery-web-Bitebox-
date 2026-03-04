import express from "express";
import authMiddleware from "../middlewares/auth.js";
import { addToCart, removeFromCart, getUserCart } from "../controllers/cartController.js";

const cartRouter = express.Router();

cartRouter.post('/add', authMiddleware, addToCart);

cartRouter.post('/remove', authMiddleware, removeFromCart);

cartRouter.get('/list', authMiddleware, getUserCart);

export default cartRouter;