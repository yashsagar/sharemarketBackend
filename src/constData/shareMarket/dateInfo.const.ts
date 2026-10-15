export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const MONTH_NUMBER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const DAYS_NUMBER = [1, 2, 3, 4, 5, 6, 7];

export type BaseDateInfo = {
  monthName: (typeof MONTHS)[number];
  monthNumber: (typeof MONTH_NUMBER)[number];
  dayName: (typeof DAYS)[number];
  dayNumber: (typeof DAYS_NUMBER)[number];
  dateString: string;
  year: string;
  date: Date;
};

export type DateDBType = {
  workingDays: BaseDateInfo[];
  weekEndHolidays: BaseDateInfo[];
  specialTradingDays: (BaseDateInfo & {
    nameOfTheHoliday: string;
    sessionType: string;
    marketOpen: string;
    marketClose: string;
  })[];
  yearlyHolidays: (BaseDateInfo & {
    nameOfTheHoliday: string;
  })[];
  nseIndexExpairyDays: BaseDateInfo[];
  nseStockExpairyDays: BaseDateInfo[];
};

export const NSE_SPECIAL_TRADING_SESSIONS = [
  {
    dateString: "2022-10-24",
    name: "Diwali Muhurat Trading",
    sessionType: "MUHURAT",
    marketOpen: "18:15",
    marketClose: "19:15",
    timezone: "Asia/Kolkata",
  },
  {
    dateString: "2023-11-12",
    name: "Diwali Muhurat Trading",
    sessionType: "MUHURAT",
    marketOpen: "18:15",
    marketClose: "19:15",
    timezone: "Asia/Kolkata",
  },
  {
    dateString: "2024-11-01",
    name: "Diwali Muhurat Trading",
    sessionType: "MUHURAT",
    marketOpen: "18:00",
    marketClose: "19:00",
    timezone: "Asia/Kolkata",
  },
  {
    dateString: "2025-10-21",
    name: "Diwali Muhurat Trading",
    sessionType: "MUHURAT",
    marketOpen: "13:45",
    marketClose: "14:45",
    timezone: "Asia/Kolkata",
  },
  {
    dateString: "2026-11-08",
    name: "Diwali Muhurat Trading",
    sessionType: "MUHURAT",
    marketOpen: "",
    marketClose: "",
    timezone: "Asia/Kolkata",
  },
];

export const NSE_HOLIDAYS = [
  //2025
  { dateString: "2025-02-26", nameOfTheHoliday: "Mahashivratri" },
  { dateString: "2025-03-14", nameOfTheHoliday: "Holi" },
  { dateString: "2025-03-31", nameOfTheHoliday: "Id-Ul-Fitr (Ramadan Eid)" },
  { dateString: "2025-04-10", nameOfTheHoliday: "Shri Mahavir Jayanti" },
  {
    dateString: "2025-04-14",
    nameOfTheHoliday: "Dr. Baba Saheb Ambedkar Jayanti",
  },
  { dateString: "2025-04-18", nameOfTheHoliday: "Good Friday" },
  { dateString: "2025-05-01", nameOfTheHoliday: "Maharashtra Day" },
  { dateString: "2025-08-15", nameOfTheHoliday: "Independence Day" },
  { dateString: "2025-08-27", nameOfTheHoliday: "Ganesh Chaturthi" },
  {
    dateString: "2025-10-02",
    nameOfTheHoliday: "Mahatma Gandhi Jayanti/Dussehra",
  },
  { dateString: "2025-10-21", nameOfTheHoliday: "Diwali Laxmi Pujan" },
  { dateString: "2025-10-22", nameOfTheHoliday: "Diwali-Balipratipada" },
  {
    dateString: "2025-11-05",
    nameOfTheHoliday: "Prakash Gurpurb Sri Guru Nanak Dev",
  },
  { dateString: "2025-12-25", nameOfTheHoliday: "Christmas" },

  // 2026
  { dateString: "2026-01-26", nameOfTheHoliday: "Republic Day" },
  { dateString: "2026-03-03", nameOfTheHoliday: "Holi" },
  { dateString: "2026-03-26", nameOfTheHoliday: "Shri Ram Navami" },
  { dateString: "2026-03-31", nameOfTheHoliday: "Shri Mahavir Jayanti" },
  { dateString: "2026-04-03", nameOfTheHoliday: "Good Friday" },
  {
    dateString: "2026-04-14",
    nameOfTheHoliday: "Dr. Baba Saheb Ambedkar Jayanti",
  },
  { dateString: "2026-05-01", nameOfTheHoliday: "Maharashtra Day" },
  { dateString: "2026-05-28", nameOfTheHoliday: "Bakri Id" },
  { dateString: "2026-06-26", nameOfTheHoliday: "Muharram" },
  { dateString: "2026-09-14", nameOfTheHoliday: "Ganesh Chaturthi" },
  { dateString: "2026-10-02", nameOfTheHoliday: "Mahatma Gandhi Jayanti" },
  { dateString: "2026-10-20", nameOfTheHoliday: "Dussehra" },
  { dateString: "2026-11-10", nameOfTheHoliday: "Diwali-Balipratipada" },
  { dateString: "2026-11-24", nameOfTheHoliday: "Guru Nanak Jayanti" },
  { dateString: "2026-12-25", nameOfTheHoliday: "Christmas" },
] as const;

export const NSE_INDEX_EXPIRY_DATE = [
  "2026-10-19",
  "2026-10-27",
  "2026-11-03",
  "2026-11-09",
  "2026-11-17",
  "2026-11-23",
  "2026-12-29",
  "2027-03-30",
  "2027-06-29",
  "2027-09-28",
  "2027-12-28",
  "2028-06-27",
  "2028-12-26",
  "2029-06-26",
  "2029-12-24",
  "2030-06-25",
  "2030-12-31",
  "2031-06-24",
];

export const NSE_STOCK_EXPIRY_DATE = [
  "2026-10-27",
  "2026-11-23",
  "2026-12-29",
  "2027-03-30",
  "2027-06-29",
  "2027-09-28",
];
