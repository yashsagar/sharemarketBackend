import { Router } from "express";

export const mainRouter = Router();

mainRouter.get("/test", (_req, res) => {
  res.send("workings");
});
