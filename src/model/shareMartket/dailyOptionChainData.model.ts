import { Schema } from "mongoose";
import { mainDB } from "../../config/dbConnection.js";
import type { OptionChainDataType } from "../../types/dbTypes/shareMarket/optionChainData.js";

export const dailyOptionChainDataSchema = new Schema<OptionChainDataType>(
  {
    optionSymbol: {
      type: String,
      enum: ["OPTSTK", "OPTIDX"],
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

    optionType: {
      type: String,
      enum: ["CE", "PE"],
      required: true,
    },

    strikePrice: {
      type: Number,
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

    underlingPrice: {
      type: Number,
      required: true,
    },

    notionalValue: {
      type: Number,
      required: true,
    },

    premiumTradedValue: {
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
    totlOptionValue: {
      type: Number,
    },
  },
  {
    timestamps: true,
  },
);

dailyOptionChainDataSchema.index({
  symbol: 1,
  date: 1,
  expiryDate: 1,
  optionType: 1,
  strikePrice: 1,
});

export const dailyOptionChainDataModel = mainDB.model<OptionChainDataType>(
  "dailyOptionChainData",
  dailyOptionChainDataSchema,
);
