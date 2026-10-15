import type { sectorList } from "../../../constData/sectorList.js";
import type { IsinNumaber } from "../../../constData/shareMarket/isinNumber.js";
import type { NseSeries } from "../../../constData/shareMarket/nseSeries.js";
import type { ShareNames } from "../../../constData/shareMarket/shareNameSymbolNameList.js";
import type { SymbolList } from "../../../constData/shareMarket/shareSymbol.js";

export type ShareInfoType = {
  name: ShareNames[];
  symbol: SymbolList;
  isNifty50: boolean;
  isBankNifty: boolean;
  nifty50AddedDate: Date[];
  isNiftyNext50: boolean;
  niftyNext50AddedDate: Date[];
  isFandOStorck: boolean;
  fAndOAddedDate: Date[];
  series: NseSeries;
  isinNumber: IsinNumaber;
  faceValue: number;
  paidUpValue: number;
  dateOfListing: Date;
  sector: (typeof sectorList)[number][];
  lotSize: number;
  lotSizeHistory: {
    changeDate: Date;
    oldLotSize: Number;
    newLotSize: Number;
  }[];
  nifty50Weightage: number;
  nifty50WeightageRank: number;
  nifty50WeightageHistory: {
    changeDate: Date;
    oldWeightage: Number;
    newWeightage: Number;
  }[];
  bankNiftyWeightage: number;
  bankNiftyWeightageRank: number;
  bankNiftyWeightageHistory: {
    changeDate: Date;
    oldWeightage: Number;
    newWeightage: Number;
  }[];
};
