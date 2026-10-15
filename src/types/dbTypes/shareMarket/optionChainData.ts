import type { SymbolList } from "../../../constData/shareMarket/shareSymbol.js";

export type OptionChainDataType = {
  optionSymbol: "OPTSTK" | "OPTIDX";
  symbol: SymbolList;
  expiryDate: Date;
  stringExpiryDate: string;
  optionType: "CE" | "PE";
  strikePrice: number;
  previousDayClose: number;
  open: number;
  high: number;
  low: number;
  close: number;
  settlementClose: number;
  netchange: number;
  OI: number;
  tradedQty: number;
  tradedContract: number;
  underlingPrice: number;
  notionalValue: number;
  premiumTradedValue: number;
  date: Date;
  stringDate: string;

  totlOptionValue: number;
};
