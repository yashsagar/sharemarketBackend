import { Router } from "express";
import * as oneTimeSeedingController from "../control/onetimeSeeding/vix.control.js";

export const oneTimeSeedingRoute = Router();

oneTimeSeedingRoute
  .route("/oneTimeSeeding/vix")
  .post(oneTimeSeedingController.updateVix);
