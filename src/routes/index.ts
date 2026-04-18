import { Router } from "express";
import { mainRouter } from "./main.route.js";

export const combinRoutes = Router();

combinRoutes.use(mainRouter);
