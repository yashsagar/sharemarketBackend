import type { Request, Response } from "express";
import { service } from "../../service/index.js";
import { sendErrorResponse } from "../../utils/sendErrorResponse.js";

export const updateVix = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const data = await service.oneTimeSeedingVix.updateVix(payload);
    res.send(data);
  } catch (error) {
    sendErrorResponse(error, res);
  }
};
