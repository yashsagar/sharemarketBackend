export type ProductIdDBType = {
  commodityName: string;
  type: "future" | "option";
  productIds: {
    code: number;
    name: string;
  }[];
};
