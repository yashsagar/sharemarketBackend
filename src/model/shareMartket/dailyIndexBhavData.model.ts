import { Schema } from "mongoose";
import { mainDB } from "../../config/dbConnection.js";
import type { DailyIndexBhavData } from "../../types/dbTypes/shareMarket/dailyIndexBhavData.type.js";

export const DailyIndexBhavDataSchema = new Schema<DailyIndexBhavData>({
  name: {
    type: String,
    required: true,
  },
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

  changeValue: {
    type: Number,
    required: true,
  },

  percentageOfChange: {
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

  PE: {
    type: Number,
    required: true,
  },

  PB: {
    type: Number,
    required: true,
  },

  dividentYield: {
    type: Number,
    required: true,
  },
});

DailyIndexBhavDataSchema.index({ symbol: 1 });
DailyIndexBhavDataSchema.index(
  { symbol: 1, date: 1 },
  {
    unique: true,
  },
);

export const dailyIndexBhavDataModel = mainDB.model<DailyIndexBhavData>(
  "dailyIndexBhavData",
  DailyIndexBhavDataSchema,
);
