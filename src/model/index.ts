import type { Model } from "mongoose";
import type { SectorListDBType } from "../types/dbTypes/sectorList.type.js";
import type { ShareInfoDBType } from "../types/dbTypes/shareInfo.type.js";
import { sectorListModel } from "./sectorList.js";
import { shareInfoModel } from "./shareInfo.js";
import type { VixDBType } from "../types/dbTypes/vix.type.js";
import { vixModel } from "./vix.js";

type DbType = {
  shareInfo: Model<ShareInfoDBType>;
  sectorList: Model<SectorListDBType>;
  vix: Model<VixDBType>;
};

export const dbModel: DbType = {
  shareInfo: shareInfoModel,
  sectorList: sectorListModel,
  vix: vixModel,
};
