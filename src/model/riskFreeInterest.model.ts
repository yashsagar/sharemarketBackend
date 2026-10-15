import { Schema } from "mongoose";
import type { RiskFreeInterestDBType } from "../types/dbTypes/riskFreeInterent.type.js";
import { mainDB } from "../config/dbConnection.js";

const riskFreeInterestSchema = new Schema<RiskFreeInterestDBType>(
  {
    current: {
      type: Number,
    },
    history: [
      {
        date: Date,
        rate: Number,
      },
    ],
  },
  {
    strict: "throw",
    timestamps: true,
  },
);

export const riskFreeInterentModule = mainDB.model<RiskFreeInterestDBType>(
  "riskFreeInterest",
  riskFreeInterestSchema,
);
