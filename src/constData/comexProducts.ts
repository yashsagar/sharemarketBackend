export const COMEX_PRODUCTS = {
  gold: {
    name: "Gold",
    symbol: "GC",
  },

  silver: {
    name: "Silver",
    symbol: "SI",
  },

  crudeOil: {
    name: "Crude Oil",
    symbol: "CL",
  },

  naturalGas: [
    {
      symbol: "NG",
      name: "Henry Hub Natural Gas Futures",
    },
    {
      symbol: "HH",
      name: "Henry Hub Last-day Financial Futures",
    },
    {
      symbol: "HP",
      name: "Henry Hub Penultimate Financial Futures",
    },
    {
      symbol: "LNE",
      name: "Natural Gas Options", //Natural Gas Option (European) or (american)
    },
    {
      symbol: "G3B",
      name: "Natural Gas (Henry Hub) Last-day Financial 3 Month Spread Option",
    },
    {
      symbol: "G4X",
      name: "Natural Gas (Henry Hub) Last-day Financial 1 Month Spread Option",
    },
  ],
} as const;

export type ComexProductKeys = keyof typeof COMEX_PRODUCTS;
