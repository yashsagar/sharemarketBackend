import mongoose from "mongoose";
import { sectorList } from "../constData/segmentList.js";
import type { SectorListDBType } from "../types/dbTypes/sectorList.js";

const sectorListSchema = new mongoose.Schema<SectorListDBType>([
  {
    name: {
      type: String,
      enum: sectorList,
    },
    numberOfShares: {
      type: Number,
    },
    id: {
      type: mongoose.Schema.Types.ObjectId,
      default: new mongoose.Types.ObjectId(),
    },
  },
]);

export const sectorListModel = mongoose.model<SectorListDBType>(
  "sectorList",
  sectorListSchema,
);
