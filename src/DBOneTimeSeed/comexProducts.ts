import { COMEX_PRODUCTS } from "../constData/comexProducts.js";
import { dbModel } from "../model/index.js";

const feeComexProduct = async () => {
  await dbModel.constCollection.updateOne(
    {},
    {
      $set: {
        comexProduct: COMEX_PRODUCTS,
      },
    },
    { upsert: true },
  );
};

feeComexProduct();
