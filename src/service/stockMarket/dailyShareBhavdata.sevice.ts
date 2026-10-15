import { dbModel } from "../../model/index.js";
import type { DailyShareBhavData } from "../../types/dbTypes/shareMarket/dailyShareBhavData.type.js";

export const dailyShareBhavdataUpdate = async (
  payload: DailyShareBhavData[],
) => {
  const dbResults = await dbModel.dailyShareBhavData.insertMany(payload);
  return dbResults;
};
