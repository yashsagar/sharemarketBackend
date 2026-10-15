import { Schema } from "mongoose";
import type { MonthCodeDBType } from "../../types/dbTypes/comex/monthCode.type.js";
import { MonthCodeDBSchema } from "../comex/monthCode.model.js";
import { mainDB } from "../../config/dbConnection.js";
import type { ComexProductsBDType } from "../../types/dbTypes/comex/comexProducts.type.js";
import { ComexProductSchema } from "../comex/comexProduct.model.js";
import { ProductIdsSchema } from "../comex/productId.model.js";
import type { ProductIdDBType } from "../../types/dbTypes/comex/productID.type.js";

export type ConstCollection = {
  monthCode: MonthCodeDBType;
  comexProduct: ComexProductsBDType;
  productId: ProductIdDBType[];
};

const constCollectionSchema = new Schema<ConstCollection>(
  {
    monthCode: MonthCodeDBSchema,
    comexProduct: ComexProductSchema,
    productId: [ProductIdsSchema],
  },
  {
    timestamps: true,
  },
);

export const constCollectionModule = mainDB.model<ConstCollection>(
  "constCollection",
  constCollectionSchema,
);
