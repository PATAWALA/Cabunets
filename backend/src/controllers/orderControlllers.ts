import { Request, Response } from "express";
import { Offer } from "../models/Offres.model.model";
import { Order } from "../models/Commande.model.model";

/* =====================
   Créer une commande (PUBLIC)
===================== */
export const createOrder = async (req: Request, res: Response) => {
  try {
    const {
      offerId,
      buyerName,
      phoneNumber,
      units,
      currency,
      paymentMethod,
    } = req.body;

    const offer = await Offer.findById(offerId).populate("seller");

    if (!offer) {
      return res.status(404).json({ message: "Offre non trouvée" });
    }

    const amount =
      currency === "FC"
        ? offer.priceFC * units
        : offer.priceUSD * units;

    const order = await Order.create({
      seller: offer.seller,
      offer: offer._id,
      buyerName,
      phoneNumber,
      network: offer.network,
      units,
      currency,
      amount,
      paymentMethod,
    });

    // 🔗 WhatsApp (message pré-rempli)
    const whatsappLink = `https://wa.me/${(offer.seller as any).whatsapp}?text=${encodeURIComponent(`
Bonjour,
Je souhaite commander :

Produit : ${offer.title}
Réseau : ${offer.network}
Unités : ${units}
Montant : ${amount} ${currency}
Paiement : ${paymentMethod}

Merci 🙏
    `)}`;

    res.status(201).json({
      message: "Commande créée",
      order,
      whatsappLink,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Voir commandes d’un vendeur (VENDEUR)
===================== */
export const getSellerOrders = async (req: any, res: Response) => {
  try {
    const orders = await Order.find({ seller: req.user.id })
      .populate("offer", "title network")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   Marquer commande livrée (VENDEUR)
===================== */
export const markOrderDelivered = async (req: any, res: Response) => {
  try {
    const { id } = req.params;

    const order = await Order.findOneAndUpdate(
      { _id: id, seller: req.user.id },
      { delivered: true },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Commande non trouvée" });
    }

    res.status(200).json({ message: "Commande livrée", order });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
