import { dbModel } from "../../model/index.js";
import type { FutureDataType } from "../../types/dbTypes/shareMarket/futureDataType.js";

export const dailyFutureDataUpdate = async (payload: FutureDataType[]) => {
  const dbResults = await dbModel.dailyFutreData.insertMany(payload);
  return dbResults;
};
