import type { Response } from "express";
import { isCustomError } from "./customError.js";

export const sendErrorResponse = (error: unknown, res: Response) => {
  if (isCustomError(error)) {
    return res.status(error.statusCode).send(error);
  }
  // fallback handling
  if (error instanceof Error) {
    return res.status(500).json({
      message: error.message,
      name: error.name,
    });
  }

  // unknown error type
  return res.status(500).json({
    message: "Something went wrong",
    name: "genericError",
  });
};
