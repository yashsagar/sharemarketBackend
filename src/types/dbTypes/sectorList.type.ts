import { Types } from "mongoose";
import { sectorList } from "../../constData/sectorList.js";

export type SectorListDBType = {
  name: (typeof sectorList)[number];
  numberOfShares: number;
  id: Types.ObjectId;
}[];
