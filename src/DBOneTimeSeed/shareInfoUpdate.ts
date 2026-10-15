import fs from "fs/promises";
import { NIFTY_50_LIST } from "../constData/shareMarket/nifty50.js";
import { NIFTY_NEXT50_LIST } from "../constData/shareMarket/niftyNext50.js";
import { dbModel } from "../model/index.js";
import { F_AND_O_SYMBOL_LIST } from "../constData/shareMarket/fAndoSymbolList.js";
import { fAndOWeightage } from "../constData/shareMarket/fAndOweightage.js";
import { F_AND_O_LOT_SIZE } from "../constData/shareMarket/fAndOLotSize.js";
import { BANK_NIFTY_WEIGHTAGE } from "../constData/shareMarket/bankNiftyWeightage.js";

const NIFTY_50_LIST_SET = new Set(NIFTY_50_LIST);
const NIFTY_50_NEXT_LIST_SET = new Set(NIFTY_NEXT50_LIST);
const F_AND_O_SYMBOL_LIST_SET = new Set(F_AND_O_SYMBOL_LIST);

const fAndOWeightageMap = new Map(Object.entries(fAndOWeightage));
const bankNiftyWeightageMap = new Map(Object.entries(BANK_NIFTY_WEIGHTAGE));
const lotSizeMap = new Map(Object.entries(F_AND_O_LOT_SIZE));

const selectedFile = "../backend/src/resources/baseStockList.csv";

const csv = await fs.readFile(selectedFile, "utf8");

const lines = csv.trim().split("\n");

// const headers = lines[0].split(",");

const symbolInfoDB = [];

const previosDocInfo = await dbModel.shareInfo.find().lean();

const previosDocInfoSet = new Map(
  previosDocInfo.map((doc) => [doc.symbol, doc]),
);

for (const symbolInfo of lines.slice(1)) {
  const value: any = symbolInfo.split(",");

  const fAndOweightageInfo = fAndOWeightageMap.get(value[0].trim());

  const bankNiftyWeightageInfo = bankNiftyWeightageMap.get(value[0].trim());

  const lotSizeMapInfo = lotSizeMap.get(value[0].trim());

  if (!previosDocInfoSet.has(value[0].trim())) {
    symbolInfoDB.push({
      name: [value[1].trim()],
      symbol: value[0].trim(),
      isNifty50: NIFTY_50_LIST_SET.has(value[0].trim()),
      isBankNifty: bankNiftyWeightageInfo ? true : false,
      nifty50AddedDate: [], // need to work
      isNiftyNext50:
        NIFTY_50_LIST_SET.has(value[0].trim()) ||
        NIFTY_50_NEXT_LIST_SET.has(value[0].trim()),
      niftyNext50AddedDate: [], // need to work
      isFandOStorck: F_AND_O_SYMBOL_LIST_SET.has(value[0].trim()),
      fAndOAddedDate: [], // need to work
      series: value[2].trim(),
      isinNumber: value[6].trim(),
      faceValue: Number(value[7].trim()),
      paidUpValue: Number(value[4].trim()),
      dateOfListing: new Date(value[3].trim()),
      sector: [], // need to work
      lotSize: lotSizeMapInfo ?? 0,
      lotSizeHistory: [],
      nifty50Weightage: fAndOweightageInfo ? fAndOweightageInfo.percentage : 0,
      nifty50WeightageRank: fAndOweightageInfo ? fAndOweightageInfo.rank : 0,
      nifty50WeightageHistory: [],
      bankNiftyWeightage: bankNiftyWeightageInfo?.percentage ?? 0,
      bankNiftyWeightageRank: bankNiftyWeightageInfo?.rank ?? 0,
      bankNiftyWeightageHistory: [],
    });
  }
}

const writeInfo = await dbModel.shareInfo.insertMany(symbolInfoDB);
