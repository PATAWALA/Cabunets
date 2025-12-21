// controllers/adminController.ts (nouveau fichier)
import { Request, Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { User } from "../models/User.model";
import axios from "axios";

/* =====================
   Valider un vendeur (admin)
===================== */
export const approveSeller = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé. Admin uniquement." });
    }

    const seller = await User.findOne({ _id: id, role: "SELLER" });
    
    if (!seller) {
      return res.status(404).json({ message: "Vendeur non trouvé" });
    }

    if (seller.isApproved) {
      return res.status(400).json({ message: "Ce vendeur est déjà validé" });
    }

    // Mettre à jour le vendeur
    seller.isApproved = true;
    seller.approvalDate = new Date();
    await seller.save();

    // Envoyer notification WhatsApp si numéro disponible
    if (seller.whatsapp) {
      try {
        await sendWhatsAppNotification(seller.whatsapp, seller.fullName, message);
      } catch (whatsappError) {
        console.error("Erreur lors de l'envoi WhatsApp:", whatsappError);
        // On continue même si l'envoi WhatsApp échoue
      }
    }

    res.status(200).json({
      message: "Vendeur validé avec succès",
      seller: {
        id: seller._id,
        fullName: seller.fullName,
        whatsapp: seller.whatsapp,
        isApproved: seller.isApproved,
        approvalDate: seller.approvalDate,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Bloquer un utilisateur (admin)
===================== */
export const blockUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé. Admin uniquement." });
    }

    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    if (user.role === "ADMIN") {
      return res.status(400).json({ message: "Impossible de bloquer un administrateur" });
    }

    user.isBlocked = true;
    user.isActive = false;
    await user.save();

    res.status(200).json({
      message: "Utilisateur bloqué avec succès",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        isBlocked: user.isBlocked,
        blockedAt: new Date(),
        reason: reason || "Raison non spécifiée",
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Débloquer un utilisateur (admin)
===================== */
export const unblockUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé. Admin uniquement." });
    }

    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    user.isBlocked = false;
    user.isActive = true;
    await user.save();

    res.status(200).json({
      message: "Utilisateur débloqué avec succès",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        isBlocked: user.isBlocked,
        unblockedAt: new Date(),
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Lister tous les utilisateurs (admin)
===================== */
export const getAllUsers = async (req: AuthRequest, res: Response) => {
  try {
    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé. Admin uniquement." });
    }

    const { role, status } = req.query;
    let filter: any = {};

    if (role) filter.role = role;
    if (status === "approved") filter.isApproved = true;
    if (status === "pending") filter.isApproved = false;
    if (status === "blocked") filter.isBlocked = true;

    const users = await User.find(filter)
      .select("fullName email phone role shopName isApproved isBlocked isActive createdAt lastLogin")
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Supprimer un utilisateur (admin)
===================== */
export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    if (req.user.role !== "ADMIN") {
      return res.status(403).json({ message: "Accès refusé. Admin uniquement." });
    }

    const user = await User.findById(id);
    
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    if (user.role === "ADMIN" && user._id.toString() !== req.user.id) {
      return res.status(400).json({ message: "Impossible de supprimer un autre administrateur" });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "Utilisateur supprimé avec succès",
      deletedUser: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Fonction d'envoi WhatsApp
===================== */
const sendWhatsAppNotification = async (whatsappNumber: string, sellerName: string, customMessage?: string) => {
  // Nettoie le numéro (enlève les espaces, +, etc.)
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  
  // Message par défaut
  const defaultMessage = `Bonjour ${sellerName} ! Votre compte vendeur sur Cabukaka a été validé. Vous pouvez maintenant accéder à votre tableau de bord pour commencer à vendre : https://cabukaka.com/vendeur/dashboard`;
  
  const message = customMessage || defaultMessage;
  
  // URL pour l'API WhatsApp (exemple avec Twilio ou service similaire)
  // Remplace par ta propre configuration d'API WhatsApp
  const whatsappApiUrl = `https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`;
  
  const payload = {
    Body: message,
    From: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
    To: `whatsapp:+${cleanNumber}`
  };

  try {
    const response = await axios.post(whatsappApiUrl, new URLSearchParams(payload), {
      auth: {
        username: process.env.TWILIO_ACCOUNT_SID!,
        password: process.env.TWILIO_AUTH_TOKEN!
      },
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    });
    
    console.log(`Notification WhatsApp envoyée à ${cleanNumber}:`, response.data);
    return response.data;
  } catch (error) {
    console.error("Erreur d'envoi WhatsApp:", error);
    throw error;
  }
};