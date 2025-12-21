import api from "../utils/api";
import { AuthResponse,SellerCategory,NetworkType,RegisterPayload, LoginPayload, AuthUser } from "../types/auth.types";

// Interface pour l'utilisateur du backend - avec types exacts
interface BackendUser {
  _id?: string;
  id?: string;
  fullName?: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  shopName?: string;
  role?: string;
  isApproved?: boolean;
  isBlocked?: boolean;
  createdAt?: string;
  photo?: string;
  description?: string;
  advantage?: string;
  networks?: NetworkType[];
  availability?: string;
  categories?: SellerCategory[];
  isOnline?: boolean;
  isActive?: boolean;
  approvalDate?: string;
  lastLogin?: string;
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

// Fonction pour normaliser l'utilisateur venant du backend
const normalizeUser = (user: BackendUser): AuthUser => {
  return {
    id: user._id || user.id || '',
    _id: user._id,
    fullName: user.fullName || '',
    email: user.email,
    phone: user.phone,
    shopName: user.shopName,
    role: (user.role?.toUpperCase() as 'ADMIN' | 'SELLER' | 'BUYER') || 'SELLER',
    isApproved: user.isApproved !== undefined ? user.isApproved : true, // Maintenant toujours approuvé
    isBlocked: user.isBlocked || false,
    createdAt: user.createdAt ? new Date(user.createdAt) : undefined,
    photo: user.photo,
    description: user.description,
    advantage: user.advantage,
    whatsapp: user.whatsapp,
    networks: user.networks,
    availability: user.availability,
    categories: user.categories,
    isOnline: user.isOnline,
    isActive: user.isActive,
    // Gérer les dates optionnelles
    ...(user.approvalDate && { approvalDate: new Date(user.approvalDate) }),
    ...(user.lastLogin && { lastLogin: new Date(user.lastLogin) }),
  };
};

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const emailOrPhone = payload.emailOrPhone || '';
  
  if (!emailOrPhone) {
    throw new Error("Email ou téléphone requis");
  }

  // Vérifier si c'est un email ou un téléphone
  const isEmail = emailOrPhone.includes('@');
  
  const formattedPayload = isEmail 
    ? { email: emailOrPhone, password: payload.password }
    : { phone: emailOrPhone, password: payload.password };

  console.log('🔐 Login payload:', formattedPayload);
  
  try {
    const response = await api.post("/auth/login", formattedPayload);
    console.log('✅ Login response:', response.data);
    
    // Normaliser l'utilisateur
    const normalizedUser = normalizeUser(response.data.user);
    
    return {
      message: response.data.message,
      user: normalizedUser,
      token: response.data.token
    };
  } catch (error: unknown) {
    const apiError = error as ApiError;
    console.error('❌ Login failed:', apiError.response?.data || apiError.message);
    throw error;
  }
};

export const register = async (payload: RegisterPayload): Promise<AuthResponse> => {
  // Vérification des champs requis
  if (!payload.email || !payload.phone || !payload.password) {
    throw new Error("Email, téléphone et mot de passe sont requis");
  }

  const formattedPayload = {
    fullName: payload.fullName || '',
    email: payload.email,
    phone: payload.phone,
    password: payload.password,
    confirmPassword: payload.confirmPassword || payload.password,
    role: (payload.role || "SELLER").toUpperCase(),
    shopName: payload.shopName || ''
  };

  console.log('📝 Register payload envoyé:', formattedPayload);
  
  try {
    const response = await api.post("/auth/register", formattedPayload);
    console.log('✅ Register response reçue:', response.data);
    
    // Normaliser l'utilisateur
    const normalizedUser = normalizeUser(response.data.user);
    
    return {
      message: response.data.message,
      user: normalizedUser,
      token: response.data.token
    };
  } catch (error: unknown) {
    const apiError = error as ApiError;
    console.error('❌ Register failed:', {
      status: apiError.response?.status,
      data: apiError.response?.data,
      message: apiError.message
    });
    throw error;
  }
};

export const getMyAccount = async (token: string): Promise<AuthUser> => {
  const response = await api.get("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  
  return normalizeUser(response.data);
};

export const updateMyAccount = async (
  data: Partial<{ fullName: string; email: string; phone: string; password?: string }>,
  token: string
): Promise<AuthUser> => {
  const response = await api.put("/auth/me", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  
  return normalizeUser(response.data);
};

export const logout = async (): Promise<{ message: string }> => {
  const response = await api.post("/auth/logout");
  return response.data;
};