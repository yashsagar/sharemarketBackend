import type { ComexProductKeys } from "../../../constData/comexProducts.js";

export type ComexProductsBDType = {
  [K in ComexProductKeys]: {
    name: string;
    symbol: string;
  };
};
