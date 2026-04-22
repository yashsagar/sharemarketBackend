import { dbModel } from "../../model/index.js";
import type { VixDBDoc } from "../../types/dbTypes/vix.type.js";
import type { VixPayload } from "../../types/vix.type.js";

export const updateVix = async (data: VixPayload[]) => {
  let minDate: number | null = null;
  let maxDate: number | null = null;

  const payloadMap: Map<string, VixPayload> = data.reduce(
    (acc: Map<string, VixPayload>, item: VixPayload) => {
      try {
      } catch (error) {}

      const time = new Date(item.Date);

      acc.set(time.toISOString(), item);

      // find min
      if (minDate === null || time.getTime() < minDate) {
        minDate = time.getTime();
      }

      // find max
      if (maxDate === null || time.getTime() > maxDate) {
        maxDate = time.getTime();
      }

      return acc;
    },
    new Map<string, VixPayload>(),
  );

  const isHasDuplicatedata = await dbModel.vix.find({
    Date: {
      $gte: minDate,
      $lte: maxDate,
    },
  });

  const needToDeleteDate: Set<Date> = new Set();

  const deletedData: VixDBDoc[] = [];

  if (isHasDuplicatedata.length > 0) {
    for (const doc of isHasDuplicatedata) {
      if (payloadMap.get(doc.Date.toISOString())) {
        needToDeleteDate.add(doc.Date);
        deletedData.push(doc);
      }
    }

    await dbModel.vix.deleteMany({
      Date: { $in: [...needToDeleteDate] },
    });
  }

  await dbModel.vix.insertMany([...payloadMap.values()]);

  return {
    updatedData: [...payloadMap.values()],
    deletedData,
  };
};
