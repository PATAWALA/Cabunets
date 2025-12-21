"use client";

import { ReactNode, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { login as loginService, register as registerService } from "../services/authService";
import { AuthUser, LoginPayload, RegisterPayload, AuthResponse } from "../types/auth.types";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  // Normaliser le rôle
  const normalizeUserRole = (userData: AuthUser): AuthUser => {
    return {
      ...userData,
      role: userData.role.toUpperCase() as 'ADMIN' | 'SELLER' | 'BUYER'
    };
  };

  // Charger la session au démarrage
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (storedToken && storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser) as AuthUser;
          const normalizedUser = normalizeUserRole(parsedUser);
          
          // Vérifier que le token n'est pas expiré
          const tokenParts = storedToken.split('.');
          if (tokenParts.length === 3) {
            setUser(normalizedUser);
            setToken(storedToken);
            console.log('🔄 Auth initialized successfully');
          } else {
            console.warn('🔄 Invalid token format, clearing storage');
            localStorage.removeItem("token");
            localStorage.removeItem("user");
          }
        } catch (error) {
          console.error('🔄 Error parsing stored user:', error);
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      } else {
        console.log('🔄 No stored auth found');
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Redirection basée sur le rôle - SIMPLIFIÉE
  const redirectBasedOnRole = useCallback((user: AuthUser) => {
    const normalizedRole = user.role.toUpperCase();
    
    console.log('📍 Redirection automatique pour:', normalizedRole);
    
    if (normalizedRole === "ADMIN") {
      navigate("/admin/dashboard");
    } else if (normalizedRole === "SELLER") {
      // Plus de vérification isApproved - direct au dashboard
      navigate("/vendeur/dashboard");
    } else {
      navigate("/");
    }
  }, [navigate]);

  // Inscription
  const register = async (data: RegisterPayload): Promise<AuthResponse> => {
    console.log('📝 AuthProvider - Inscription appelée');
    
    const response = await registerService(data);
    const normalizedUser = normalizeUserRole(response.user);
    
    setUser(normalizedUser);
    setToken(response.token);
    
    localStorage.setItem("token", response.token);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    
    // Redirection AUTOMATIQUE après inscription
    console.log('📝 Inscription réussie, redirection...');
    redirectBasedOnRole(normalizedUser);
    
    return { ...response, user: normalizedUser };
  };

  // Connexion
  const login = async (data: LoginPayload): Promise<AuthResponse> => {
    console.log('🔑 AuthProvider - Login called');
    
    try {
      const response = await loginService(data);
      
      // Normaliser le rôle de l'utilisateur
      const normalizedUser = normalizeUserRole(response.user);
      
      setUser(normalizedUser);
      setToken(response.token);
      
      // Stocker dans localStorage
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(normalizedUser));
      
      console.log('🔑 Auth state updated');
      
      // Redirection automatique après login
      console.log('🔑 Starting redirection...');
      redirectBasedOnRole(normalizedUser);
      
      return { ...response, user: normalizedUser };
    } catch (error) {
      console.error('🔑 Login error in AuthProvider:', error);
      throw error;
    }
  };

  // Déconnexion
  const logout = (): void => {
    console.log('🚪 AuthProvider - Logout called');
    
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // Rafraîchir les données utilisateur
  const refreshUserData = async (): Promise<void> => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser) as AuthUser;
        const normalizedUser = normalizeUserRole(parsedUser);
        setUser(normalizedUser);
      } catch {
        // Ignorer l'erreur
      }
    }
  };

  // Mettre à jour le compte
  const updateAccount = async (data: Partial<AuthUser>): Promise<void> => {
    if (!user) return;
    
    const updatedUser = { ...user, ...data };
    const normalizedUser = normalizeUserRole(updatedUser);
    setUser(normalizedUser);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        loading,
        login,
        register,
        logout,
        updateAccount,
        refreshUserData,
        redirectBasedOnRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};