import { Request, Response } from "express";
import { User } from "../models/User.model";
import { AuthRequest } from "../middlewares/auth.middleware";
import { hashPassword, comparePassword, generateToken } from "../utilis/auth";

export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password, confirmPassword, role, shopName } = req.body;

    console.log('📝 Inscription reçue:', { fullName, email, phone, role, shopName });

    // Validation du mot de passe
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Les mots de passe ne correspondent pas" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Le mot de passe doit contenir au moins 6 caractères" });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ message: "Email ou téléphone déjà utilisé" });
    }

    const hashedPassword = await hashPassword(password);

    // Créer l'utilisateur avec approbation automatique
    const newUser = await User.create({
      fullName,
      email,
      phone,
      whatsapp: phone, // Toujours stocker pour compatibilité
      shopName: shopName || undefined,
      password: hashedPassword,
      role: role || "SELLER", // Par défaut SELLER si non spécifié
      isApproved: true, // APPROBATION AUTOMATIQUE
      isActive: true,
      isOnline: true,
      approvalDate: new Date(), // Date d'approbation immédiate
    });

    const token = generateToken(newUser._id.toString(), newUser.role.toLowerCase() as "admin" | "vendor");

    console.log('✅ Utilisateur créé:', newUser._id);

    res.status(201).json({
      message: "Compte créé avec succès !",
      user: {
        id: newUser._id,
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        shopName: newUser.shopName,
        isApproved: true, // Toujours true maintenant
      },
      token,
    });
  } catch (error: any) {
    console.error('❌ Erreur inscription:', error);
    res.status(500).json({ message: error.message });
  }
};

// Connexion simplifiée
export const login = async (req: Request, res: Response) => {
  try {
    const { email, phone, password } = req.body;

    // Vérifier si on a un email OU un téléphone
    if ((!email && !phone) || !password) {
      return res.status(400).json({ message: "Email/téléphone et mot de passe requis" });
    }

    // Trouver l'utilisateur par email OU téléphone
    const user = await User.findOne({
      $or: [{ email }, { phone }]
    });

    if (!user) {
      return res.status(401).json({ message: "Identifiants incorrects" });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Identifiants incorrects" });
    }

    // Vérifier si le compte est bloqué
    if (user.isBlocked) {
      return res.status(403).json({ message: "Compte bloqué" });
    }

    const token = generateToken(user._id.toString(), user.role.toLowerCase() as "admin" | "vendor");

    res.status(200).json({
      message: "Connexion réussie",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        shopName: user.shopName,
        role: user.role,
        isApproved: user.isApproved, // Maintenant toujours true
        isBlocked: user.isBlocked,
      },
      token,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Récupérer mon compte
===================== */
export const getMyAccount = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select(
      "fullName email phone role createdAt"
    );

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json(user);
  } catch (error: unknown) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

/* =====================
   Modifier mon compte
===================== */
export const updateMyAccount = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;
    const { fullName, email, phone, password } = req.body;

    const updateData: {
      fullName?: string;
      email?: string;
      phone?: string;
      password?: string;
    } = {};

    if (fullName) updateData.fullName = fullName;
    if (email) updateData.email = email;
    if (phone) updateData.phone = phone;

    if (password) {
      updateData.password = await hashPassword(password);
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select("fullName email phone role");

    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({
      message: "Compte mis à jour avec succès",
      user: updatedUser,
    });
  } catch (error: unknown) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

/* =====================
   Déconnexion (logique)
===================== */
export const logout = async (_req: Request, res: Response) => {
  /**
   * Le JWT est stateless.
   * La vraie déconnexion se fait côté frontend
   * (suppression du token).
   */
  res.status(200).json({
    message: "Déconnexion réussie",
  });
};