import {
  indexInfoList,
  type IndexSymbol,
} from "../constData/shareMarket/indexNameInfo.js";
// import { NIFTY_50_LIST } from "../constData/shareMarket/nifty50.js";
// import { NIFTY_NEXT50_LIST } from "../constData/shareMarket/niftyNext50.js";
import { dbModel } from "../model/index.js";
import type { IndexInfo } from "../types/dbTypes/shareMarket/indexInfo.type.js";

const previousDoc = await dbModel.indexInfo.find();

const previousDocMap = new Map(previousDoc.map((doc) => [doc.symbol, doc]));

const needToUpdateData: IndexInfo[] = [];

for (const indexInfo of indexInfoList) {
  const matchingDoc = previousDocMap.get(indexInfo.indexCode as IndexSymbol);

  if (!matchingDoc) {
    needToUpdateData.push({
      name: [indexInfo.indexName],
      symbol: indexInfo.indexCode as IndexSymbol,
      listOfShare: [],
    });
  }
}

if (needToUpdateData.length > 0) {
  await dbModel.indexInfo.insertMany(needToUpdateData);
}

// await dbModel.indexInfo.updateOne(
//   {
//     symbol: "NIFTYNEXT50",
//   },
//   {
//     $set: { listOfShare: NIFTY_NEXT50_LIST },
//   },
// );
