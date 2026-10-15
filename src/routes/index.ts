import { Router } from "express";
import { mainRouter } from "./main.route.js";
import { oneTimeSeedingRoute } from "./oneTimeSeeding.route.js";
import { sharemarketRouter } from "./sharemarket.route.js";

export const combinRoutes = Router();
combinRoutes.use(mainRouter);
combinRoutes.use(oneTimeSeedingRoute);
combinRoutes.use("/shareMarket", sharemarketRouter);
