// services/offerService.ts

import api from "../utils/api";
import { 
  Offer, 
  CreateOfferPayload, 
  UpdateOfferPayload, 
  SellerWithOffers,
  OfferFilters,
  NetworkType 
} from "../types/Offres.types";

export const offerService = {
  /* =====================
     PUBLIC - Sans authentification
  ===================== */

  /* GET - Toutes les offres (avec filtres) */
  async getAll(filters?: OfferFilters): Promise<Offer[]> {
    const res = await api.get<Offer[]>("/offers", { params: filters });
    return res.data;
  },

  /* GET - Offre par ID */
  async getById(id: string): Promise<Offer> {
    const res = await api.get<Offer>(`/offers/${id}`);
    return res.data;
  },

  /* GET - Vendeur avec ses offres */
  async getSellerWithOffers(sellerId: string): Promise<SellerWithOffers> {
    const res = await api.get<SellerWithOffers>(`/offers/seller/${sellerId}`);
    return res.data;
  },

  /* GET - Offres par réseau */
  async getByNetwork(network: NetworkType): Promise<Offer[]> {
    const res = await api.get<Offer[]>("/offers", { 
      params: { network, isActive: true } 
    });
    return res.data;
  },

  /* GET - Recherche d'offres */
  async search(query: string, network?: NetworkType): Promise<Offer[]> {
    const res = await api.get<Offer[]>("/offers", { 
      params: { 
        search: query,
        network,
        isActive: true 
      } 
    });
    return res.data;
  },

  /* =====================
     VENDEUR - Requiert authentification
  ===================== */

  /* POST - Créer une offre */
  async create(data: CreateOfferPayload): Promise<Offer> {
    const res = await api.post<{ message: string; offer: Offer }>("/offers", data);
    return res.data.offer;
  },

  /* PUT - Mettre à jour une offre */
  async update(id: string, data: UpdateOfferPayload): Promise<Offer> {
    const res = await api.put<{ message: string; offer: Offer }>(`/offers/${id}`, data);
    return res.data.offer;
  },

  /* DELETE - Supprimer une offre */
  async delete(id: string): Promise<{ message: string }> {
    const res = await api.delete<{ message: string }>(`/offers/${id}`);
    return res.data;
  },

  /* GET - Mes offres (vendeur connecté) */
  async getMyOffers(): Promise<Offer[]> {
    // Note: Vous devrez créer cette route côté backend
    const res = await api.get<Offer[]>("/offers/my");
    return res.data;
  },

  /* PATCH - Activer/Désactiver une offre */
  async toggleActive(id: string, isActive: boolean): Promise<Offer> {
    return this.update(id, { isActive });
  },

  /* =====================
     Statistiques et utilitaires
  ===================== */

  /* GET - Tous les réseaux disponibles */
  getAllNetworks(): NetworkType[] {
    return ["AIRTEL", "VODACOM", "ORANGE", "AFRICELL"];
  },

  /* Formater le prix pour l'affichage */
  formatPrice(offer: Offer, currency: 'FC' | 'USD' = 'FC'): string {
    const price = currency === 'FC' ? offer.priceFC : offer.priceUSD;
    const symbol = currency === 'FC' ? 'FC' : '$';
    return `${price.toLocaleString()} ${symbol}`;
  },

  /* Formater les unités */
  formatUnits(offer: Offer): string {
    if (offer.units >= 1000) {
      return `${(offer.units / 1000).toFixed(1)} Go`;
    }
    return `${offer.units} Mo`;
  }
};