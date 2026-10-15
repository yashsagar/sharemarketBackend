import { Schema } from "mongoose";
import type { ShareInfoType } from "../../types/dbTypes/shareMarket/shareInfo.type.js";
import { mainDB } from "../../config/dbConnection.js";

export const ShareInfoSchema = new Schema<ShareInfoType>({
  name: {
    type: [String],
  },

  symbol: {
    type: String,
  },

  isNifty50: {
    type: Boolean,
    default: false,
  },
  isBankNifty: {
    type: Boolean,
    default: false,
  },
  nifty50AddedDate: {
    type: [Date],
  },
  isNiftyNext50: {
    type: Boolean,
  },
  niftyNext50AddedDate: {
    type: [Date],
  },
  isFandOStorck: {
    type: Boolean,
  },
  fAndOAddedDate: {
    type: [Date],
  },
  series: {
    type: String,
  },
  isinNumber: {
    type: String,
  },

  faceValue: {
    type: Number,
  },
  paidUpValue: {
    type: Number,
  },
  dateOfListing: {
    type: Date,
  },
  sector: {
    type: [String],
    default: [],
  },
  lotSize: {
    type: Number,
    default: 0,
  },
  lotSizeHistory: {
    type: [
      {
        changeDate: Date,
        oldLotSize: Number,
        newLotSize: Number,
      },
    ],
    default: [],
  },

  nifty50Weightage: {
    type: Number,
    default: 0,
  },
  nifty50WeightageRank: {
    type: Number,
    default: 0,
  },
  nifty50WeightageHistory: {
    type: [
      {
        changeDate: Date,
        oldWeightage: Number,
        newWeightage: Number,
      },
    ],
    default: [],
  },

  bankNiftyWeightage: {
    type: Number,
    default: 0,
  },
  bankNiftyWeightageRank: {
    type: Number,
    default: 0,
  },
  bankNiftyWeightageHistory: {
    type: [
      {
        changeDate: Date,
        oldWeightage: Number,
        newWeightage: Number,
      },
    ],
    default: [],
  },
});

export const shareInfoModel = mainDB.model<ShareInfoType>(
  "shareInfo",
  ShareInfoSchema,
);
