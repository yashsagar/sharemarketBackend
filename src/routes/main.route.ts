import axios from "axios";
import { Router } from "express";

export const mainRouter = Router();

mainRouter.get("/test", (_req, res) => {
  res.send("workings");
});

mainRouter.post("/getDataFromNSE", async (req, res) => {
  try {
    const { url } = req.body;

    const api = axios.create({
      headers: {
        "User-Agent": "Mozilla/5.0",
        Referer: "https://www.nseindia.com/",
        Accept: "application/json",
      },
      timeout: 10000,
    });

    const response = await api.get(url);

    res.send(response.data);
  } catch (error) {
    res.status(500).send((error as Error).message);
  }
});
