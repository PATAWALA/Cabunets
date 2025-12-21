// routes/authRoutes.ts
import { Router } from "express";
import { register, login,  getMyAccount,updateMyAccount,logout, } from "../controllers/authController";
import { User } from "../models/User.model";
import { hashPassword } from "../utilis/auth";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

// Créer un admin automatiquement si aucun n'existe
router.get("/init-admin", async (req, res) => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      return res.status(400).json({ message: "ADMIN_EMAIL ou ADMIN_PASSWORD manquant dans le .env" });
    }

    const existingAdmin = await User.findOne({ email: adminEmail, role: "ADMIN" });
    if (existingAdmin) {
      return res.status(200).json({ message: "Admin déjà créé", admin: existingAdmin });
    }

    const hashedPassword = await hashPassword(adminPassword);

    const newAdmin = await User.create({
      fullName: "Admin",
      email: adminEmail,
      password: hashedPassword,
      role: "ADMIN",
      isActive: true,
      isApproved: true,
    });

    res.status(201).json({ message: "Admin créé avec succès", admin: newAdmin });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});


/* =====================
   Public
===================== */
router.post("/register", register);
router.post("/login", login);



/* =====================
   Compte utilisateur
===================== */
router.get("/me", protect, getMyAccount);
router.put("/me", protect, updateMyAccount);
router.post("/logout", protect, logout);


export default router;
