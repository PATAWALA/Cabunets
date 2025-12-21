import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User, sellerCategories } from "../models/User.model";

export interface AuthRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;

    // 1. Vérifier le header Authorization
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Non autorisé, token manquant" });
    }

    // 2. Vérifier et décoder le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { 
      id: string; 
      role: string;
      iat?: number;
      exp?: number;
    };
    
    console.log('🔐 Token décodé:', decoded);

    // 3. Vérifier si l'utilisateur existe et n'est pas bloqué
    const user = await User.findById(decoded.id);
    if (!user || user.isBlocked) {
      return res.status(401).json({ message: "Utilisateur bloqué ou inexistant" });
    }

    // 4. Attacher l'utilisateur à la requête
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    // 5. Mettre à jour la dernière connexion
    user.lastLogin = new Date();
    await user.save();

    next();
  } catch (error) {
    console.error('❌ Erreur middleware auth:', error);
    return res.status(401).json({ message: "Token invalide ou expiré" });
  }
};

// Middleware admin seulement
export const adminOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Accès refusé. Admin uniquement." });
  }
  next();
};

// Middleware vendeur seulement
export const sellerOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== "SELLER") {
    return res.status(403).json({ message: "Accès refusé. Vendeur uniquement." });
  }
  next();
};