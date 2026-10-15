export type RiskFreeInterestDBType = {
  current: number;
  history: {
    date: Date;
    rate: number;
  };
};

export type RiskFreeInterestType = {
  current: number;
  history: {
    date: string;
    rate: number;
  };
};
