import { Router } from "express";
import { updateVix } from "../control/onetimeSeeding/vix.control.js";

export const oneTimeSeedingRoute = Router();

oneTimeSeedingRoute.route("/oneTimeSeeding/vix").post(updateVix);
