import type { Model } from "mongoose";
import type { SectorListDBType } from "../types/dbTypes/sectorList.type.js";
import { sectorListModel } from "./const/sectorList.model.js";
import type { VixDBType } from "../types/dbTypes/vix.type.js";
import { vixModel } from "./vix.model.js";
import {
  constCollectionModule,
  type ConstCollection,
} from "./const/constCollection.model.js";

import { shareInfoModel } from "./shareMartket/shareInfo.model.js";
import type { ShareInfoType } from "../types/dbTypes/shareMarket/shareInfo.type.js";
import { headerMappingModule } from "./shareMartket/headerMapping.model.js";
import type { HeaderMapping } from "../types/dbTypes/shareMarket/headerMapping.type.js";
import type { DailyShareBhavData } from "../types/dbTypes/shareMarket/dailyShareBhavData.type.js";
import type { DailyIndexBhavData } from "../types/dbTypes/shareMarket/dailyIndexBhavData.type.js";
import type { IndexInfo } from "../types/dbTypes/shareMarket/indexInfo.type.js";
import { indexInfoModel } from "./shareMartket/indexInfo.model.js";
import type { OptionChainDataType } from "../types/dbTypes/shareMarket/optionChainData.js";
import type { FutureDataType } from "../types/dbTypes/shareMarket/futureDataType.js";
import { dailyIndexBhavDataModel } from "./shareMartket/dailyIndexBhavData.model.js";
import { dailyShareBhavDataModel } from "./shareMartket/dailyShareBhavData.model.js";
import { dailyOptionChainDataModel } from "./shareMartket/dailyOptionChainData.model.js";
import { dailyFutreDataModel } from "./shareMartket/dailyFutureBhavData.model.js";
import type { DateDBType } from "../constData/shareMarket/dateInfo.const.js";
import { dateModel } from "./const/dataInfo.model.js";

type DbType = {
  sectorList: Model<SectorListDBType>;
  vix: Model<VixDBType>;
  constCollection: Model<ConstCollection>;
  shareInfo: Model<ShareInfoType>;
  headerMapping: Model<HeaderMapping>;
  indexInfo: Model<IndexInfo>;
  dailyIndexBhavData: Model<DailyIndexBhavData>;
  dailyShareBhavData: Model<DailyShareBhavData>;
  dailyOptionChainData: Model<OptionChainDataType>;
  dailyFutreData: Model<FutureDataType>;
  date: Model<DateDBType>;
};

export const dbModel: DbType = {
  sectorList: sectorListModel,
  vix: vixModel,
  constCollection: constCollectionModule,
  shareInfo: shareInfoModel,
  headerMapping: headerMappingModule,
  indexInfo: indexInfoModel,
  dailyIndexBhavData: dailyIndexBhavDataModel,
  dailyShareBhavData: dailyShareBhavDataModel,
  dailyOptionChainData: dailyOptionChainDataModel,
  dailyFutreData: dailyFutreDataModel,
  date: dateModel,
};
