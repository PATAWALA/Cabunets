import { createContext } from "react";
import { AuthUser, LoginPayload, RegisterPayload } from "../types/auth.types";

export interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: LoginPayload) => Promise<void>;
  register: (data: RegisterPayload) => Promise<void>;
  logout: () => void;
  updateAccount: (
    data: Partial<{ fullName: string; email: string; phone: string; password?: string }>
  ) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);
