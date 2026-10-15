import { MONTH_CODES } from "../constData/comexMonthCode.js";
import { dbModel } from "../model/index.js";

const seedMonthCodes = async () => {
  try {
    await dbModel.constCollection.updateOne(
      {},
      {
        $set: {
          monthCode: MONTH_CODES,
        },
      },
      {
        upsert: true,
      },
    );
  } catch (error) {
    console.error(error);
  }
};

seedMonthCodes();
