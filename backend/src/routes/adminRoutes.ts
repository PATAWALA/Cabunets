// routes/adminRoutes.ts (nouveau fichier)
import { Router } from "express";
import { 
  approveSeller, 
  blockUser, 
  unblockUser, 
  getAllUsers, 
  deleteUser 
} from "../controllers/adminController";
import { protect, adminOnly } from "../middlewares/auth.middleware";

const router = Router();

router.use(protect);
router.use(adminOnly);

// Gestion des vendeurs
router.put("/sellers/:id/approve", approveSeller); // Valider un vendeur
router.put("/users/:id/block", blockUser); // Bloquer un utilisateur
router.put("/users/:id/unblock", unblockUser); // Débloquer un utilisateur
router.get("/users", getAllUsers); // Lister tous les utilisateurs
router.delete("/users/:id", deleteUser); // Supprimer un utilisateur

export default router;