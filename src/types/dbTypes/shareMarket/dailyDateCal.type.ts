export type DailyDateCalDbType = {
  market: "NSC" | "BSC";
  name: string;
  expDate: Date;
  remainingDays: number;
  symbol: string; // YYYY-MM-DD-marketName-name
};
