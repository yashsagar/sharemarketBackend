import type { Model } from "mongoose";
import type { SectorListDBType } from "../types/dbTypes/sectorList.js";
import type { ShareInfoDBType } from "../types/dbTypes/shareInfo.js";
import { sectorListModel } from "./sectorList.js";
import { shareInfoModel } from "./shareInfo.js";

type DbType = {
  shareInfo: Model<ShareInfoDBType>;
  sectorList: Model<SectorListDBType>;
};

export const dbModel: DbType = {
  shareInfo: shareInfoModel,
  sectorList: sectorListModel,
};
