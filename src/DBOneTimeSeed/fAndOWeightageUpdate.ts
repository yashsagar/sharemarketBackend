import { BANK_NIFTY_WEIGHTAGE } from "../constData/shareMarket/bankNiftyWeightage.js";
import { fAndOWeightage } from "../constData/shareMarket/fAndOweightage.js";
import { dbModel } from "../model/index.js";

for (const [symbol, info] of Object.entries(fAndOWeightage)) {
  const symbolDoc = await dbModel.shareInfo.findOne({
    symbol: symbol,
  });

  if (symbolDoc) {
    symbolDoc.nifty50WeightageRank = info.rank;
    symbolDoc.nifty50Weightage = info.percentage;
    symbolDoc.nifty50WeightageHistory = [];

    await symbolDoc.save();
  }
}

// bankNifty update
for (const [symbol, info] of Object.entries(BANK_NIFTY_WEIGHTAGE)) {
  const symbolDoc = await dbModel.shareInfo.findOne({
    symbol: symbol,
  });

  if (symbolDoc) {
    symbolDoc.nifty50WeightageRank = info.rank;
    symbolDoc.nifty50Weightage = info.percentage;
    symbolDoc.nifty50WeightageHistory = [];

    await symbolDoc.save();
  }
}
