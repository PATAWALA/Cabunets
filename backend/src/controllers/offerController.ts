import { Request, Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import { Offer } from "../models/Offres.model.model";
import { User } from "../models/User.model";

/* =====================
   Créer une offre (VENDEUR)
===================== */
export const createOffer = async (req: AuthRequest, res: Response) => {
  try {
    const sellerId = req.user.id;

    const offer = await Offer.create({
      seller: sellerId,
      ...req.body,
    });

    res.status(201).json({ message: "Offre créée", offer });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Modifier une offre (VENDEUR)
===================== */
export const updateOffer = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const offer = await Offer.findOneAndUpdate(
      { _id: id, seller: req.user.id },
      req.body,
      { new: true }
    );

    if (!offer) {
      return res.status(404).json({ message: "Offre non trouvée" });
    }

    res.status(200).json({ message: "Offre mise à jour", offer });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Supprimer une offre (VENDEUR)
===================== */
export const deleteOffer = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const offer = await Offer.findOneAndDelete({
      _id: id,
      seller: req.user.id,
    });

    if (!offer) {
      return res.status(404).json({ message: "Offre non trouvée" });
    }

    res.status(200).json({ message: "Offre supprimée" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Voir un vendeur + ses offres (PUBLIC)
===================== */
export const getSellerWithOffers = async (req: Request, res: Response) => {
  try {
    const { sellerId } = req.params;

    const seller = await User.findOne({ _id: sellerId, role: "SELLER" })
      .select("fullName photo description whatsapp availability networks");

    if (!seller) {
      return res.status(404).json({ message: "Vendeur non trouvé" });
    }

    const offers = await Offer.find({
      seller: sellerId,
      isActive: true,
    });

    res.status(200).json({ seller, offers });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Détails d’une offre (PUBLIC)
===================== */
export const getOfferDetails = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const offer = await Offer.findById(id).populate(
      "seller",
      "fullName whatsapp photo"
    );

    if (!offer) {
      return res.status(404).json({ message: "Offre non trouvée" });
    }

    res.status(200).json(offer);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
