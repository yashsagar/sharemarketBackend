import { Router } from "express";

import * as dailyShareBhavdataController from "../control/sharemarket/dailyShareBhavData.controller.js";
import * as dailyIndexBhavdataController from "../control/sharemarket/dailyIndexBhavData.controller.js";
import * as dailyOptionBhavdataController from "../control/sharemarket/dailyOptionBhavData.controller.js";
import * as dailyFutureBhavdataController from "../control/sharemarket/dailyFutureBhavData.controller.js";

export const sharemarketRouter = Router();

// share bhavdata
sharemarketRouter
  .route("/dailyShareBhavdataUpdate")
  .post(dailyShareBhavdataController.dailyShareBhavdataUpdate);

// index bhavdata
sharemarketRouter
  .route("/dailyIndexBhavDataUpdate")
  .post(dailyIndexBhavdataController.dailyIndexBhavDataUpdate);

// option bhavdata
sharemarketRouter
  .route("/dailyOptionDataUpdate")
  .post(dailyOptionBhavdataController.dailyOptionBhavdataUpdate);

// future bhavdata
sharemarketRouter
  .route("/dailyFutureDataUpdate")
  .post(dailyFutureBhavdataController.dailyFutureDataUpdate);
