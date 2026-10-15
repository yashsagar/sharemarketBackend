import type { Nifty50List } from "../../../constData/shareMarket/nifty50.js";
import { SHARE_NAME_SYMBOL_NAME_LIST } from "../../../constData/shareMarket/shareNameSymbolNameList.js";

export type Nifty50Type = {
  [K in Nifty50List]: {
    symbol: K;
    name: (typeof SHARE_NAME_SYMBOL_NAME_LIST)[K];
    addedDate: Date[];
  };
}[Nifty50List];

export type Nifty50Schema = {
  symbol: Nifty50List;
  name: string[];
  addedDate: Date[];
};
