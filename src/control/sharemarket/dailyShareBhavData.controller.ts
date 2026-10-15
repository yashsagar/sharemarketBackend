import type { Request, Response } from "express";
import { service } from "../../service/index.js";
import { isCustomError } from "../../utils/customError.js";

export const dailyShareBhavdataUpdate = async (req: Request, res: Response) => {
  try {
  } catch (error) {
    const bodyData = req.body;

    const data =
      await service.dailyShareBhavdataService.dailyShareBhavdataUpdate(
        bodyData,
      );

    res.send({
      status: true,
      data: data,
    });

    if (isCustomError(error)) {
      return res.status(error.statusCode).send(error);
    }

    return res.status(500).send({
      message: (error as Error).message,
      isCustom: false,
      name: (error as Error).name,
    });
  }
};
