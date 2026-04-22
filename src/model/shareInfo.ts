import mongoose from "mongoose";
import { mainDB } from "../config/dbConnection.js";
import type { ShareInfoDBType } from "../types/dbTypes/shareInfo.type.js";
import { sectorList } from "../constData/segmentList.js";

const LEVELS = ["top50", "top100", "top200"] as const;

const shareInfoSchema = new mongoose.Schema<ShareInfoDBType>(
  {
    levelInfo: {
      current: {
        type: String,
        enum: LEVELS,
      },
      history: [
        {
          level: {
            type: String,
            enum: LEVELS,
          },
          date: {
            type: Date,
          },
        },
      ],
    },

    fAndOInfo: {
      current: {
        type: Boolean,
      },
      history: [
        {
          action: {
            type: String,
            enum: ["added", "removed"],
          },
          date: {
            type: Date,
          },
        },
      ],
    },

    symbol: {
      current: {
        type: String,
      },
      history: [
        {
          newName: {
            type: String,
          },
          changedDate: {
            type: Date,
          },
        },
      ],
    },

    sector: {
      type: [String],
      enum: sectorList,
    },
  },
  {
    strict: "throw",
    timestamps: true,
  },
);

export const shareInfoModel = mainDB.model<ShareInfoDBType>(
  "shareInfo",
  shareInfoSchema,
);
