import type { SymbolList } from "../../../constData/shareMarket/shareSymbol.js";

export type DailyShareBhavData = {
  symbol: SymbolList;
  date: Date;
  stringDate: string;
  prevClose: number;
  open: number;
  high: number;
  low: number;
  close: number;
  avragePrice: number;
  tradedQty: number;
  turnOverValue: number;
  noOfTrades: number;
  deliveryQty: number;
  deliveryPercentage: number;
};
