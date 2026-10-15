import type { Nifty50List } from "../../../constData/shareMarket/nifty50.js";
import type { NiftyNext50List } from "../../../constData/shareMarket/niftyNext50.js";
import { SHARE_NAME_SYMBOL_NAME_LIST } from "../../../constData/shareMarket/shareNameSymbolNameList.js";

export type NiftyNext50Type = {
  [K in Nifty50List | NiftyNext50List]: {
    symbol: K;
    name: (typeof SHARE_NAME_SYMBOL_NAME_LIST)[K];
    addedDate: Date[];
  };
}[Nifty50List | NiftyNext50List];

export type NiftyNext50Schema = {
  symbol: Nifty50List | NiftyNext50List;
  name: string[];
  addedDate: Date[];
};
