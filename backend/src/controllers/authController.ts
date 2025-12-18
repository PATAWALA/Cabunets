import { Request, Response } from "express";
import { User } from "../models/User.model";
import { AuthRequest } from "../middlewares/auth.middleware";
import { hashPassword, comparePassword, generateToken } from "../utilis/auth";

// Inscription (nom, email, téléphone, mot de passe, rôle)
export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password, role } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ message: "Email ou téléphone déjà utilisé" });
    }

    const hashedPassword = await hashPassword(password);

    const newUser = await User.create({
      fullName,
      email,
      phone,
      password: hashedPassword,
      role,
      isApproved: role === "SELLER" ? false : true, // Admin approuvé automatiquement
      isActive: true,
      isOnline: role === "SELLER" ? true : undefined,
    });

    const token = generateToken(newUser._id.toString(), newUser.role.toLowerCase() as "admin" | "vendor");

    res.status(201).json({
      message: "Utilisateur créé avec succès",
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
      },
      token,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Connexion
export const login = async (req: Request, res: Response) => {
  try {
    const { emailOrPhone, password } = req.body;

    const user = await User.findOne({
      $or: [{ email: emailOrPhone }, { phone: emailOrPhone }],
    });

    if (!user) {
      return res.status(400).json({ message: "Utilisateur non trouvé" });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Mot de passe incorrect" });
    }

    const token = generateToken(user._id.toString(), user.role.toLowerCase() as "admin" | "vendor");

    res.status(200).json({
      message: "Connexion réussie",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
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