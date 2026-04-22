import { Model, Schema } from "mongoose";
import type { VixDBType } from "../types/dbTypes/vix.type.js";
import { mainDB } from "../config/dbConnection.js";

const vixSchema = new Schema<VixDBType>(
  {
    Date: { type: Date, required: true },
    Open: { type: Number, required: true },
    High: { type: Number, required: true },
    Low: { type: Number, required: true },
    Close: { type: Number, required: true },
    PrevClose: { type: Number, required: true },
    Change: { type: Number, required: true },
    PercentChange: { type: Number, required: true },
  },
  {
    strict: "throw",
    timestamps: true,
  },
);

export const vixModel = mainDB.model<VixDBType>("vix", vixSchema);
