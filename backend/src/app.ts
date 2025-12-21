
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import authRoutes from "./routes/authRoutes";
import vendeurRoutes from "./routes/vendeurRoutes";
import offerRoutes from "./routes/offer.routes";
import adminRoutes from "./routes/adminRoutes";
import orderRoutes from "./routes/order.routes";

dotenv.config();

export const app = express();

/* ======================
   Middlewares globaux
====================== */
app.use(cors());
app.use(express.json());

/* ======================
   Connexion base de données
====================== */
connectDB();

/* ======================
   Routes
====================== */

//Auth
app.use("/api/auth", authRoutes);

// Pour vendeur & Visiteurs(Voir offres et listes vendeurs)
app.use("/api/sellers", vendeurRoutes);
app.use("/api/offers", offerRoutes);

// Visiteurs (Commender) & Vendeurs (Voirs ses commandes)
app.use("/api/orders", orderRoutes);

// Admin 
app.use("/api/admin", adminRoutes);


 
/* ======================
   Route de test (temporaire)
====================== */
app.get("/", (_, res) => {
  res.status(200).send("Cabukaka API is running 🚀");
});

/* ======================
   Gestion des erreurs (optionnel)
====================== */
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: "Erreur serveur", error: err.message });
});
