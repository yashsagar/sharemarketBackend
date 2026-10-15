import { Schema } from "mongoose";
import { mainDB } from "../../config/dbConnection.js";
import type { IndexInfo } from "../../types/dbTypes/shareMarket/indexInfo.type.js";

export const indexInfoSchema = new Schema<IndexInfo>({
  name: {
    type: [String],
  },

  symbol: {
    type: String,
  },

  listOfShare: {
    type: [String],
    default: [],
  },
});

indexInfoSchema.index({ symbol: 1 });

export const indexInfoModel = mainDB.model<IndexInfo>(
  "indexInfo",
  indexInfoSchema,
);
