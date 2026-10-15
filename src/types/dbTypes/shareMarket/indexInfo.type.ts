import type { IndexSymbol } from "../../../constData/shareMarket/indexNameInfo.js";
import type { SymbolList } from "../../../constData/shareMarket/shareSymbol.js";

export type IndexInfo = {
  name: string[];
  symbol: IndexSymbol;
  listOfShare: SymbolList[];
};
