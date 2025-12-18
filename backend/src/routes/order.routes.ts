import { Router } from "express";
import {
  createOrder,
  getSellerOrders,
  markOrderDelivered,
} from "../controllers/orderControlllers";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

/* -------- ACHETEUR -------- */
router.post("/", createOrder);

/* -------- VENDEUR -------- */
router.get("/my-orders", protect, getSellerOrders);
router.put("/:id/delivered", protect, markOrderDelivered);

export default router;
