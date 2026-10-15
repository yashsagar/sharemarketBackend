export type StrikeDataNumberFormat = {
  month: string;
  monthID: string;
  aon: string;

  globex: number;
  openOutcry: number;
  totalVolume: number;
  blockVolume: number;

  efpVol: number;
  efrVol: number;
  eooVol: number;
  efsVol: number;

  subVol: number;
  pntVol: number;
  tasVol: number;

  deliveries: number;

  opnt: number;

  atClose: number;
  change: number;

  strike: number;
  exercises: number;
};

export type TotalDataNumberFormat = {
  month: string;
  monthID: string;
  aon: string;

  globex: number;
  openOutcry: number;
  totalVolume: number;
  blockVolume: number;

  efpVol: number;
  efrVol: number;
  eooVol: number;
  efsVol: number;

  subVol: number;
  pntVol: number;
  tasVol: number;

  deliveries: number;

  opnt: number;

  atClose: number;
  change: number;

  strike: number;
  exercises: number;
};

export type NaturalGasOptionDataDBType = {
  date: Date;
  stringDate: string;
  label: "Calls" | "Puts";
  month: string;
  monthID: string;
  strikeData: StrikeDataNumberFormat;
  totalData: TotalDataNumberFormat;
};
