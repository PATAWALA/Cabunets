"use client";

import { ReactNode, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import * as authService from "../services/authService";
import { AuthUser, LoginPayload, RegisterPayload } from "../types/auth.types";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  /* =====================
     Charger la session
  ===================== */
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser) as AuthUser);

      // Optionnel : recharger les infos du compte pour être à jour
      authService.getMyAccount(storedToken).then((freshUser) => setUser(freshUser));
    }

    setLoading(false);
  }, []);

  /* =====================
     Connexion
  ===================== */
  const login = async (data: LoginPayload): Promise<void> => {
    const response = await authService.login(data);

    setUser(response.user);
    setToken(response.token);

    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));
  };

  /* =====================
     Inscription
  ===================== */
  const register = async (data: RegisterPayload): Promise<void> => {
    const response = await authService.register(data);

    setUser(response.user);
    setToken(response.token);

    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(response.user));
  };

  /* =====================
     Mettre à jour le compte
  ===================== */
  const updateAccount = async (
    data: Partial<{ fullName: string; email: string; phone: string; password?: string }>
  ): Promise<void> => {
    if (!token) throw new Error("Utilisateur non authentifié");

    const updatedUser = await authService.updateMyAccount(data, token);
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  };

  /* =====================
     Déconnexion
  ===================== */
  const logout = (): void => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        updateAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
