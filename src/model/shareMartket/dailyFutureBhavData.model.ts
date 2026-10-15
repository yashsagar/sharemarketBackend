import { Schema } from "mongoose";
import { mainDB } from "../../config/dbConnection.js";
import type { FutureDataType } from "../../types/dbTypes/shareMarket/futureDataType.js";

export const DailyFutureDataSchema = new Schema<FutureDataType>(
  {
    futureSymbol: {
      type: String,
      enum: ["FUTSTK", "FUTIDX"],
      required: true,
    },

    symbol: {
      type: String,
      required: true,
    },

    expiryDate: {
      type: Date,
      required: true,
    },

    stringExpiryDate: {
      type: String,
      required: true,
    },

    previousDayClose: {
      type: Number,
      required: true,
    },

    open: {
      type: Number,
      required: true,
    },

    high: {
      type: Number,
      required: true,
    },

    low: {
      type: Number,
      required: true,
    },

    close: {
      type: Number,
      required: true,
    },

    settlementClose: {
      type: Number,
      required: true,
    },

    netchange: {
      type: Number,
      required: true,
    },

    OI: {
      type: Number,
      required: true,
    },

    tradedQty: {
      type: Number,
      required: true,
    },

    tradedContract: {
      type: Number,
      required: true,
    },

    tradedValue: {
      type: Number,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    stringDate: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

DailyFutureDataSchema.index({
  symbol: 1,
  date: 1,
  expiryDate: 1,
});

export const dailyFutreDataModel = mainDB.model<FutureDataType>(
  "dailyFutureBhavData",
  DailyFutureDataSchema,
);
