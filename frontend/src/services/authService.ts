import api from "../utils/api";
import { AuthResponse, RegisterPayload, LoginPayload, AuthUser } from "../types/auth.types";

/* =====================
   Inscription
===================== */
export const register = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/register", payload);
  return response.data;
};

/* =====================
   Connexion
===================== */
export const login = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", payload);
  return response.data;
};

/* =====================
   Voir mon compte
===================== */
export const getMyAccount = async (token: string): Promise<AuthUser> => {
  const response = await api.get<AuthUser>("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

/* =====================
   Modifier mon compte
===================== */
export const updateMyAccount = async (
  data: Partial<{ fullName: string; email: string; phone: string; password?: string }>,
  token: string
): Promise<AuthUser> => {
  const response = await api.put<AuthUser>("/auth/me", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

/* =====================
   Déconnexion
===================== */
export const logout = async (): Promise<{ message: string }> => {
  const response = await api.post<{ message: string }>("/auth/logout");
  return response.data;
};
