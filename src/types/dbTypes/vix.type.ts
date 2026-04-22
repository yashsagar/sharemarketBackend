import { type HydratedDocument } from "mongoose";
export type VixDBType = {
  Date: Date;
  Open: number;
  High: number;
  Low: number;
  Close: number;
  PrevClose: number;
  Change: number;
  PercentChange: number;
};

export type VixDBDoc = HydratedDocument<VixDBType>;
