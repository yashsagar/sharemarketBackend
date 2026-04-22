import { Router } from "express";
import { mainRouter } from "./main.route.js";
import { oneTimeSeedingRoute } from "./oneTimeSeeding.route.js";

export const combinRoutes = Router();
combinRoutes.use(mainRouter);
combinRoutes.use(oneTimeSeedingRoute);
