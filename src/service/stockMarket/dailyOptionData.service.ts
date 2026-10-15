import { dbModel } from "../../model/index.js";
import type { OptionChainDataType } from "../../types/dbTypes/shareMarket/optionChainData.js";

export const dailyOptionDataUpdate = async (payload: OptionChainDataType[]) => {
  const dbResults = await dbModel.dailyOptionChainData.insertMany(payload);
  return dbResults;
};
