import { Request, Response } from "express"; 
import { AuthRequest } from "../middlewares/auth.middleware";
import { User, sellerCategories } from "../models/User.model";

/* =====================
   Récupérer tous les vendeurs (option filtrage par catégorie)
===================== */
export const getAllSellers = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    let filter: any = { role: "SELLER" };
    if (category && typeof category === "string" && sellerCategories.includes(category)) {
      filter.categories = category;
    }

    const sellers = await User.find(filter).select(
      "fullName description photo availability categories"
    );

    res.status(200).json(sellers);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Récupérer un vendeur par ID
===================== */
export const getSellerById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const seller = await User.findOne({ _id: id, role: "SELLER" }).select(
      "fullName description photo availability whatsapp networks categories"
    );

    if (!seller) return res.status(404).json({ message: "Vendeur non trouvé" });

    res.status(200).json(seller);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Créer le profil vendeur
===================== */
export const createSellerProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;
    const { fullName, description, availability, whatsapp, networks, categories } = req.body;

    // Vérifier si le profil existe déjà
    const existingSeller = await User.findOne({ _id: userId, role: "SELLER" });
    if (!existingSeller) return res.status(404).json({ message: "Utilisateur non trouvé" });

    if (existingSeller.description || existingSeller.photo) {
      return res.status(400).json({ message: "Profil déjà créé. Utilisez la modification." });
    }

    // Validation des catégories
    let validCategories: string[] | undefined;
    if (categories && Array.isArray(categories)) {
      validCategories = categories.filter(cat => sellerCategories.includes(cat));
    }

    const updateData: any = {
      fullName,
      description,
      availability,
      whatsapp,
      networks,
      categories: validCategories,
      isApproved: true, // Profil complet -> approuvé
    };

    if (req.file) updateData.photo = `/uploads/${req.file.filename}`;

    const updatedSeller = await User.findOneAndUpdate(
      { _id: userId, role: "SELLER" },
      updateData,
      { new: true }
    ).select("fullName description availability whatsapp networks photo categories");

    res.status(200).json({ message: "Profil vendeur créé", seller: updatedSeller });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Modifier le profil vendeur
===================== */
export const updateSellerProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;
    const { fullName, description, availability, whatsapp, networks, categories } = req.body;

    // Validation des catégories
    let validCategories: string[] | undefined;
    if (categories && Array.isArray(categories)) {
      validCategories = categories.filter(cat => sellerCategories.includes(cat));
    }

    const updateData: any = {
      fullName,
      description,
      availability,
      whatsapp,
      networks,
      categories: validCategories,
    };

    if (req.file) updateData.photo = `/uploads/${req.file.filename}`;

    const updatedSeller = await User.findOneAndUpdate(
      { _id: userId, role: "SELLER" },
      updateData,
      { new: true }
    ).select("fullName description availability whatsapp networks photo categories");

    if (!updatedSeller) return res.status(404).json({ message: "Vendeur non trouvé" });

    res.status(200).json({ message: "Profil vendeur mis à jour", seller: updatedSeller });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Supprimer le profil vendeur (par le vendeur lui-même)
===================== */
export const deleteOwnProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user.id;

    const deletedSeller = await User.findOneAndDelete({ _id: userId, role: "SELLER" });

    if (!deletedSeller) return res.status(404).json({ message: "Profil vendeur non trouvé" });

    res.status(200).json({ message: "Profil vendeur supprimé avec succès" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Supprimer un vendeur (admin uniquement)
===================== */
export const deleteSeller = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé" });
    }

    const deletedSeller = await User.findOneAndDelete({ _id: id, role: "SELLER" });

    if (!deletedSeller) return res.status(404).json({ message: "Vendeur non trouvé" });

    res.status(200).json({ message: "Vendeur supprimé avec succès" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

