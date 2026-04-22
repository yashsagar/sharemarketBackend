import type { VixDBType } from "./dbTypes/vix.type.js";

export type VixPayload = Omit<VixDBType, "Date"> & {
  Date: string;
};
