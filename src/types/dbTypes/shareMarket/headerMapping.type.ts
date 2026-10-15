export type BhavdataType = {
  symbol: (string | "SYMBOL")[];
  series: (string | "SERIES")[];
  date: (string | "DATE1")[];
  prevClose: (string | "PREV_CLOSE")[];
  open: (string | "OPEN_PRICE")[];
  high: (string | "HIGH_PRICE")[];
  low: (string | "LOW_PRICE")[];
  close: (string | "CLOSE_PRICE")[];
  lastPrice: (string | "LAST_PRICE")[];
  avragePrice: (string | "AVG_PRICE")[];
  tradedQty: (string | "TTL_TRD_QNTY")[];
  turnOverValue: (string | "TURNOVER_LACS")[];
  noOfTrades: (string | "NO_OF_TRADES")[];
  deliveryQty: (string | "DELIV_QTY")[];
  deliveryPercentage: (string | "DELIV_PER")[];
};

export type HeaderMapping = {
  bhavdata: BhavdataType;
};
