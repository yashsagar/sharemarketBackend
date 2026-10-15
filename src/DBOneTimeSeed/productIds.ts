import { PRODUCT_IDS } from "../constData/productIds.js";
import { dbModel } from "../model/index.js";

const feedProductIds = async () => {
  try {
    await dbModel.constCollection.updateOne(
      {},
      {
        $set: { productId: PRODUCT_IDS },
      },
      { upsert: true },
    );

    console.log("productIds feed successful");
  } catch (error) {
    console.log("Failed to update productIds feed");
  }
};

await feedProductIds();
