// types/Offer.types.ts

export type NetworkType = "AIRTEL" | "VODACOM" | "ORANGE" | "AFRICELL";

export interface Offer {
  _id: string;
  seller: {
    _id: string;
    fullName: string;
    whatsapp?: string;
    photo?: string;
  };
  title: string;
  description?: string;
  network: NetworkType;
  units: number;
  priceFC: number;
  priceUSD: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateOfferPayload {
  title: string;
  description?: string;
  network: NetworkType;
  units: number;
  priceFC: number;
  priceUSD: number;
}

export interface UpdateOfferPayload extends Partial<CreateOfferPayload> {
  isActive?: boolean;
}

export interface SellerWithOffers {
  seller: {
    _id: string;
    fullName: string;
    photo?: string;
    description?: string;
    whatsapp?: string;
    availability?: string;
    networks?: string[];
  };
  offers: Offer[];
}

// Pour le filtrage et la recherche
export interface OfferFilters {
  network?: NetworkType;
  sellerId?: string;
  minPriceFC?: number;
  maxPriceFC?: number;
  isActive?: boolean;
  search?: string;
}