import { Schema } from "mongoose";
import { mainDB } from "../../config/dbConnection.js";
import type { DailyShareBhavData } from "../../types/dbTypes/shareMarket/dailyShareBhavData.type.js";

const dailyShareBhavDataSchema = new Schema<DailyShareBhavData>(
  {
    symbol: {
      type: String,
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
    prevClose: {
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
    avragePrice: {
      type: Number,
      required: true,
    },
    tradedQty: {
      type: Number,
      required: true,
    },
    turnOverValue: {
      type: Number,
      required: true,
    },
    noOfTrades: {
      type: Number,
      required: true,
    },
    deliveryQty: {
      type: Number,
      required: true,
    },
    deliveryPercentage: {
      type: Number,
      required: true,
    },
  },
  {
    strict: "throw",
    timestamps: true,
  },
);

dailyShareBhavDataSchema.index({ date: 1 });
dailyShareBhavDataSchema.index({ symbol: 1 });
dailyShareBhavDataSchema.index({ symbol: 1, stringDate: 1 }, { unique: true });

export const dailyShareBhavDataModel = mainDB.model<DailyShareBhavData>(
  "dailyShareBhavData",
  dailyShareBhavDataSchema,
);
