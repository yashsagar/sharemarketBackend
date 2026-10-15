import { Schema } from "mongoose";
import type { ProductIdDBType } from "../../types/dbTypes/comex/productID.type.js";

export const ProductIdsSchema = new Schema<ProductIdDBType>(
  {
    commodityName: { type: String },
    type: { type: String, enum: ["future", "option"] },
    productIds: [
      {
        code: { type: Number },
        name: { type: String },
      },
    ],
  },
  {
    _id: false, // ✅ important for subdocs
    timestamps: false,
    strict: "throw",
  },
);
