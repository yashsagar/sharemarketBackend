import { dbModel } from "../../model/index.js";
import type { DailyIndexBhavData } from "../../types/dbTypes/shareMarket/dailyIndexBhavData.type.js";

export const dailyIndexBhavDataUpdate = async (
  payload: DailyIndexBhavData[],
) => {
  const dbResults = await dbModel.dailyIndexBhavData.insertMany(payload);
  return dbResults;
};
