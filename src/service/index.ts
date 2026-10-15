import * as oneTimeSeedingVix from "./oneTimeSeeding/vix.service.js";
import * as dailyShareBhavdataService from "./stockMarket/dailyShareBhavdata.sevice.js";
import * as dailyIndexBhavdataService from "./stockMarket/dailyIndexBhavdata.service.js";
import * as dailyOptionDataService from "./stockMarket/dailyOptionData.service.js";
import * as dailyFutureDataService from "./stockMarket/dailyFutureData.service.js";

export const service = {
  oneTimeSeedingVix,
  dailyShareBhavdataService,
  dailyIndexBhavdataService,
  dailyOptionDataService,
  dailyFutureDataService,
};
