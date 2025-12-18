export type UserRole = "ADMIN" | "SELLER";

export interface AuthUser {
  id: string;
  fullName: string;
  email?: string;
  role: UserRole;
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
}

export interface LoginPayload {
  email?: string;
  phone?: string;
  password: string;
}
