import type { Request, Response } from "express";
import { service } from "../../service/index.js";
import { isCustomError } from "../../utils/customError.js";

export const dailyIndexBhavDataUpdate = async (req: Request, res: Response) => {
  try {
    const bodyData = req.body;
    const data =
      await service.dailyIndexBhavdataService.dailyIndexBhavDataUpdate(
        bodyData,
      );

    res.send({
      status: true,
      data: data,
    });
  } catch (error) {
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
