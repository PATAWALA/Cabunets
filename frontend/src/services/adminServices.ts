import api from "../utils/api";
import { AuthUser } from "../types/auth.types";

export interface AdminActionResponse {
  message: string;
  user: Partial<AuthUser>;
}

// Interface pour les erreurs API
interface ApiError {
  response?: {
    status?: number;
    data?: {
      message?: string;
    };
  };
  message?: string;
}

export const adminService = {
  /* =====================
     Lister tous les utilisateurs (AVEC GESTION D'ERREUR)
  ===================== */
  async getAllUsers(filters?: {
    role?: string;
    status?: string;
  }): Promise<AuthUser[]> {
    try {
      const response = await api.get<AuthUser[]>("/admin/users", {
        params: filters,
      });
      return response.data;
    } catch (error: unknown) {
      const apiError = error as ApiError;
      console.warn("⚠️ Erreur lors du chargement des utilisateurs:", {
        status: apiError.response?.status,
        message: apiError.response?.data?.message || apiError.message
      });
      
      // Si accès refusé (403) ou non authentifié (401), retourner tableau vide
      if (apiError.response?.status === 401 || apiError.response?.status === 403) {
        console.log("🔒 Accès refusé à /admin/users - Retour tableau vide");
        return [];
      }
      
      // Pour les autres erreurs, throw
      throw error;
    }
  },

  /* =====================
     Bloquer un utilisateur
  ===================== */
  async blockUser(userId: string, reason?: string): Promise<AdminActionResponse> {
    try {
      const response = await api.put<AdminActionResponse>(
        `/admin/users/${userId}/block`,
        { reason }
      );
      return response.data;
    } catch (error: unknown) {
      const apiError = error as ApiError;
      console.error("Erreur lors du blocage de l'utilisateur:", apiError);
      throw error;
    }
  },

  /* =====================
     Débloquer un utilisateur
  ===================== */
  async unblockUser(userId: string): Promise<AdminActionResponse> {
    try {
      const response = await api.put<AdminActionResponse>(
        `/admin/users/${userId}/unblock`
      );
      return response.data;
    } catch (error: unknown) {
      const apiError = error as ApiError;
      console.error("Erreur lors du déblocage de l'utilisateur:", apiError);
      throw error;
    }
  },

  /* =====================
     Supprimer un utilisateur
  ===================== */
  async deleteUser(userId: string): Promise<AdminActionResponse> {
    try {
      const response = await api.delete<AdminActionResponse>(
        `/admin/users/${userId}`
      );
      return response.data;
    } catch (error: unknown) {
      const apiError = error as ApiError;
      console.error("Erreur lors de la suppression de l'utilisateur:", apiError);
      throw error;
    }
  },
};