import axios from "axios";
import { Router } from "express";
import * as mainController from "../control/main.controler.js";

export const mainRouter = Router();

mainRouter.get("/test", (_req, res) => {
  res.send("workings");
});

mainRouter.post("/getDataFromNSE", mainController.getDataFromNSE);
