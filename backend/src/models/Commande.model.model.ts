import { Schema, model, Document, Types } from "mongoose";

export interface IOrder extends Document {
  seller: Types.ObjectId;
  offer: Types.ObjectId;
  buyerName?: string;
  phoneNumber?: string;
  network: string;
  units: number;
  currency: "FC" | "USD";
  amount: number;
  paymentMethod: string;
  paymentStatus: "PENDING" | "PAID" | "FAILED";
  delivered: boolean;
}

const OrderSchema = new Schema<IOrder>(
  {
    seller: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    offer: {
      type: Schema.Types.ObjectId,
      ref: "Offer",
      required: true,
    },

    buyerName: String,
    phoneNumber: String,
    network: String,
    units: Number,

    currency: {
      type: String,
      enum: ["FC", "USD"],
    },

    amount: Number,

    paymentMethod: String, // ex: Airtel Money, Orange Money

    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED"],
      default: "PENDING",
    },

    delivered: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Order = model<IOrder>("Order", OrderSchema);
