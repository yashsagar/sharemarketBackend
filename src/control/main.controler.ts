import axios from "axios";
import type { Request, Response } from "express";

export const getDataFromNSE = async (req: Request, res: Response) => {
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
};
