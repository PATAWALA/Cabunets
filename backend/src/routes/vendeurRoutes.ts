import { Router } from "express";
import {
  getAllSellers,
  getSellerById,
  createSellerProfile,
  updateSellerProfile,
  deleteOwnProfile,
  deleteSeller,
} from "../controllers/VendeurController";
import { protect, adminOnly } from "../middlewares/auth.middleware";
import { upload } from "../middlewares/upload";

const router = Router();

router.use(protect);

// Liste de tous les vendeurs, filtrable par catégorie
router.get("/", getAllSellers);

// Détails d'un vendeur
router.get("/:id", getSellerById);

// Créer le profil vendeur (vendeur)
router.post("/profile", upload.single("photo"), createSellerProfile);

// Modifier le profil vendeur (vendeur)
router.put("/profile", upload.single("photo"), updateSellerProfile);

// Supprimer son propre profil (vendeur)
router.delete("/profile", deleteOwnProfile);

// Supprimer un vendeur (admin uniquement)
router.delete("/:id", adminOnly, deleteSeller);

export default router;
