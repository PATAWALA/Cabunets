import { Schema, model, Document, Types } from "mongoose";

export interface IOffer extends Document {
  seller: Types.ObjectId;
  title: string;              // ex: "Forfait Internet"
  description?: string;
  network: "AIRTEL" | "VODACOM" | "ORANGE" | "AFRICELL";
  units: number;              // quantité (ex: 1Go, 5 unités)
  priceFC: number;
  priceUSD: number;
  isActive: boolean;
}

const OfferSchema = new Schema<IOffer>(
  {
    seller: {
      type: Schema.Types.ObjectId,
      ref: "User", // ✅ IMPORTANT
      required: true,
    },

    title: { type: String, required: true },

    description: { type: String },

    network: {
      type: String,
      enum: ["AIRTEL", "VODACOM", "ORANGE", "AFRICELL"],
      required: true,
    },

    units: { type: Number, required: true },

    priceFC: { type: Number, required: true },

    priceUSD: { type: Number, required: true },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Offer = model<IOffer>("Offer", OfferSchema);
