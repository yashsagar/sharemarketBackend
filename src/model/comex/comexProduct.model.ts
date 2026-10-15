import { Schema } from "mongoose";
import type { ComexProductsBDType } from "../../types/dbTypes/comex/comexProducts.type.js";

export const ComexProductSchema = new Schema<ComexProductsBDType>({
  gold: {
    name: {
      type: String,
      enum: ["Gold"],
    },

    symbol: {
      type: String,
      enum: ["GC"],
    },
  },

  silver: {
    name: {
      type: String,
      enum: ["Silver"],
    },

    symbol: {
      type: String,
      enum: ["SI"],
    },
  },

  crudeOil: {
    name: {
      type: String,
      enum: ["Crude Oil"],
    },

    symbol: {
      type: String,
      enum: ["CL"],
    },
  },

  naturalGas: {
    name: {
      type: String,
      enum: ["Natural Gas"],
    },

    symbol: {
      type: String,
      enum: ["NG"],
    },
  },
});
