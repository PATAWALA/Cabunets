export type NetworkType = "AIRTEL" | "VODACOM" | "ORANGE" | "AFRICELL";

export type SellerCategory = 
  | "Vêtements"
  | "Cosmétiques"
  | "Alimentation"
  | "Électroniques"
  | "Accessoires"
  | "Meubles"
  | "Chaussures"
  | "Bijoux"
  | "Jouets"
  | "Sport"
  | "Livres"
  | "Fleurs"
  | "Produits locaux"
  | "Artisanat"
  | "Autres";

export type UserRole = "ADMIN" | "SELLER" | "BUYER";

export interface AuthUser {
  _id?: string; 
  id?: string; 
  fullName: string;
  email?: string;
  phone?: string;
  shopName?: string;
  role: UserRole;
  isApproved?: boolean; 
  isBlocked?: boolean;
  createdAt?: Date;
  photo?: string;
  description?: string;
  advantage?: string;
  whatsapp?: string;
  networks?: NetworkType[];
  availability?: string;
  categories?: SellerCategory[];
  isOnline?: boolean;
  isActive?: boolean;
  approvalDate?: Date;
  lastLogin?: Date;
}

export interface AuthResponse {
  message: string;
  user: AuthUser;
  token: string;
}

export interface RegisterPayload {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  confirmPassword?: string;
  role: UserRole;
  shopName?: string;
}

export interface LoginPayload {
  emailOrPhone?: string;
  password: string;
}