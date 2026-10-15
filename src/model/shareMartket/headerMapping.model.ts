import { Schema } from "mongoose";
import { mainDB } from "../../config/dbConnection.js";
import type { HeaderMapping } from "../../types/dbTypes/shareMarket/headerMapping.type.js";

const headerMappingSchema = new Schema<HeaderMapping>(
  {
    bhavdata: {
      symbol: {
        type: [String],
      },
      series: {
        type: [String],
      },
      date: {
        type: [String],
      },
      prevClose: {
        type: [String],
      },
      open: {
        type: [String],
      },
      high: {
        type: [String],
      },
      low: {
        type: [String],
      },
      close: {
        type: [String],
      },
      lastPrice: {
        type: [String],
      },
      avragePrice: {
        type: [String],
      },
      tradedQty: {
        type: [String],
      },
      turnOverValue: {
        type: [String],
      },
      noOfTrades: {
        type: [String],
      },
      deliveryQty: {
        type: [String],
      },
      deliveryPercentage: {
        type: [String],
      },
    },
  },
  {
    strict: "throw",
    timestamps: true,
  },
);

export const headerMappingModule = mainDB.model<HeaderMapping>(
  "headerMapping",
  headerMappingSchema,
);
