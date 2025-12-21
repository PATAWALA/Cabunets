// services/vendeurServices.ts
import api from "../utils/api";
import publicApi from "../utils/publicApi"; // ← Nouvelle importation
import { Seller, SellerProfilePayload } from "../types/Vendeur.types";

export const sellerService = {
  /* GET tous les vendeurs (option catégorie) - ROUTE PUBLIQUE */
  async getAll(category?: string): Promise<Seller[]> {
    const res = await publicApi.get<Seller[]>("/sellers", { // ← Utilise publicApi
      params: category ? { category } : undefined,
    });
    return res.data;
  },

  /* GET vendeur par ID - ROUTE PUBLIQUE */
  async getById(id: string): Promise<Seller> {
    const res = await publicApi.get<Seller>(`/sellers/${id}`); // ← Utilise publicApi
    return res.data;
  },

  /* CREATE profil vendeur - ROUTE PROTÉGÉE (reste avec api normale) */
  async createProfile(data: SellerProfilePayload) {
    const formData = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (value === undefined || value === null) continue;
      if (Array.isArray(value)) {
        value.forEach((v) => formData.append(key, v));
      } else {
        formData.append(key, value as string | Blob);
      }
    }
    const res = await api.post("/sellers/profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  /* UPDATE profil vendeur - ROUTE PROTÉGÉE */
  async updateProfile(data: SellerProfilePayload) {
    const formData = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (value === undefined || value === null) continue;
      if (Array.isArray(value)) {
        value.forEach((v) => formData.append(key, v));
      } else {
        formData.append(key, value as string | Blob);
      }
    }
    const res = await api.put("/sellers/profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  /* DELETE son profil - ROUTE PROTÉGÉE */
  async deleteMyProfile() {
    const res = await api.delete("/sellers/profile");
    return res.data;
  },

  /* DELETE vendeur (ADMIN) - ROUTE PROTÉGÉE */
  async deleteByAdmin(id: string) {
    const res = await api.delete(`/sellers/${id}`);
    return res.data;
  },
};