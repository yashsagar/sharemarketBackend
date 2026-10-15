export const NSE_SERIES = ["EQ", "BE", "BZ"] as const;

export type NseSeries = (typeof NSE_SERIES)[number];
