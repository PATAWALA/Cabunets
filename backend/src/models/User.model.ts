// models/User.model.ts
import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  role: "ADMIN" | "SELLER";
  photo?: string;
  description?: string;
  advantage?: string;
  whatsapp?: string;
  shopName?: string; // NOUVEAU: nom de la boutique
  networks?: ("AIRTEL" | "VODACOM" | "ORANGE" | "AFRICELL")[];
  availability?: string;
  categories?: string[];
  isOnline?: boolean;
  isApproved?: boolean;
  isActive: boolean;
  isBlocked?: boolean; // NOUVEAU: pour bloquer les utilisateurs
  approvalDate?: Date; // NOUVEAU: date d'approbation
  lastLogin?: Date; // NOUVEAU: dernière connexion
}

const sellerCategories = [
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
  "Autres"
];

const UserSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true },
    email: { type: String, unique: true, lowercase: true },
    phone: { type: String, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["ADMIN", "SELLER"], default: "SELLER" },
    shopName: { type: String }, // NOUVEAU

    // Champs spécifiques aux vendeurs
    photo: { type: String },
    description: { type: String, maxlength: 500 },
    advantage: { type: String },
    whatsapp: {  type: String, default: '' }, // OBLIGATOIRE pour les vendeurs
    networks: {
      type: [String],
      enum: ["AIRTEL", "VODACOM", "ORANGE", "AFRICELL"],
    },
    availability: { type: String, default: "Lundi – Samedi | 6h00 – 20h00" },
    categories: {
      type: [String],
      enum: sellerCategories,
    },
    isOnline: { type: Boolean, default: true },
    isApproved: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isBlocked: { type: Boolean, default: false }, // NOUVEAU
    approvalDate: { type: Date }, // NOUVEAU
    lastLogin: { type: Date }, // NOUVEAU
  },
  { timestamps: true }
);

export const User = model<IUser>("User", UserSchema);
export { sellerCategories };