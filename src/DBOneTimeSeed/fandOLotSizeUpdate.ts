import { F_AND_O_LOT_SIZE } from "../constData/shareMarket/fAndOLotSize.js";
import { dbModel } from "../model/index.js";

const symbolDoc = await dbModel.shareInfo.find();

const lotSizeMap = new Map(Object.entries(F_AND_O_LOT_SIZE));

for (const symbol of symbolDoc) {
  symbol.lotSize = lotSizeMap.get(symbol.symbol) ?? 0;
  symbol.lotSizeHistory = [];

  await symbol.save();
}
