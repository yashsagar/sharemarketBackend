import type { sectorList } from "../../constData/segmentList.js";

type ShareLevel = "top50" | "top100" | "top200";

export type ShareInfoDBType = {
  levelInfo: {
    current: ShareLevel;
    history: {
      level: ShareLevel;
      date: Date;
    }[];
  };

  fAndOInfo: {
    current: boolean;
    history: {
      action: "added" | "removed";
      date: Date;
    }[];
  };

  symbol: {
    current: string;
    history: {
      newName: string;
      changedDate: Date;
    }[];
  };

  sector: (typeof sectorList)[number][];
};
