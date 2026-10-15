// src/index.js

import cors from "cors";
import express from "express";
import { combinRoutes } from "./src/routes/index.js";
import config from "./src/config/index.js";
import "./src/config/dbConnection.js";

import "./src/DBOneTimeSeed/index.js";

const corsOptions = {
  origin: "*",
};

const app = express();

app.use((req, _res, next) => {
  console.log(req.path);
  next();
});

app.use(cors(corsOptions));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use("/api", combinRoutes);

app.listen(config.PORT, config.HOST, () => {
  console.log(`Server started on IP ${config.HOST} PORT ${config.PORT}`);
});
