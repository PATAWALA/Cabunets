// context/AuthContext.ts
import { createContext } from "react";
import { AuthUser, LoginPayload, RegisterPayload, AuthResponse } from "../types/auth.types";

export interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: LoginPayload) => Promise<AuthResponse>;
  register: (data: RegisterPayload) => Promise<AuthResponse>;
  logout: () => void;
  updateAccount?: (
    data: Partial<{ fullName: string; email: string; phone: string; password?: string }>
  ) => Promise<void>;
  refreshUserData?: () => Promise<void>;
  redirectBasedOnRole: (user: AuthUser) => void; // AJOUTÉ
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);