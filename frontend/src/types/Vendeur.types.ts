
export const SELLER_CATEGORIES = [
  "Vêtements",
  "Cosmétiques",
  "Alimentation",
  "Électroniques",
  "Accessoires",
  "Meubles",
  "Chaussures",
  "Bijoux",
  "Jouets",
  "Sport",
  "Livres",
  "Fleurs",
  "Produits locaux",
  "Artisanat",
  "Autres",
] as const;

export type SellerCategory = typeof SELLER_CATEGORIES[number];

export type NetworkType = "AIRTEL" | "VODACOM" | "ORANGE" | "AFRICELL";

export interface Seller {
  _id: string;
  fullName: string;
  photo?: string;
  description?: string;
  availability?: string;
  whatsapp?: string;
  networks?: NetworkType[];
   shopName?: string;
  categories?: SellerCategory[];
}

/* Payload création / modification */
export interface SellerProfilePayload {
  fullName: string;
  description: string;
  availability?: string;
  whatsapp: string;
  networks?: NetworkType[];
  categories?: SellerCategory[];
  photo?: File;
}