import mongoose from "mongoose";
import { sectorList } from "../../constData/sectorList.js";
import type { SectorListDBType } from "../../types/dbTypes/sectorList.type.js";
import { mainDB } from "../../config/dbConnection.js";

const sectorListSchema = new mongoose.Schema<SectorListDBType>(
  [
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
  ],
  {
    strict: "throw",
    timestamps: true,
  },
);

export const sectorListModel = mainDB.model<SectorListDBType>(
  "sectorList",
  sectorListSchema,
);
