import { bhavdata } from "../constData/shareMarket/headerMapping.js";
import { dbModel } from "../model/index.js";

await dbModel.headerMapping.updateOne(
  {},
  {
    $set: {
      bhavdata: bhavdata,
    },
  },
  { upsert: true },
);
