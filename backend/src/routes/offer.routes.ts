import { Router } from "express";
import {
  createOffer,
  updateOffer,
  deleteOffer,
  getSellerWithOffers,
  getOfferDetails,
} from "../controllers/offerController";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

/* -------- PUBLIC -------- */
router.get("/seller/:sellerId", getSellerWithOffers);
router.get("/:id", getOfferDetails);

/* -------- VENDEUR -------- */
router.post("/", protect, createOffer);
router.put("/:id", protect, updateOffer);
router.delete("/:id", protect, deleteOffer);

export default router;
