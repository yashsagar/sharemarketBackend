import {
  NSE_HOLIDAYS,
  NSE_INDEX_EXPIRY_DATE,
  NSE_SPECIAL_TRADING_SESSIONS,
  NSE_STOCK_EXPIRY_DATE,
  type DateDBType,
} from "../constData/shareMarket/dateInfo.const.js";
import { dbModel } from "../model/index.js";

export type NseHoliday = {
  dateString: string; // YYYY-MM-DD
  nameOfTheHoliday: string;
};

type BaseDateDoc = DateDBType["workingDays"][number];

function getFormatedDateDoc(date: Date): BaseDateDoc {
  const monthNumber: number = date.getMonth() + 1;
  const dayNumber: number = date.getDay() + 1;

  return {
    monthName: date.toLocaleString("en-US", {
      month: "long",
    }) as BaseDateDoc["monthName"],
    monthNumber: monthNumber as BaseDateDoc["monthNumber"],
    dayName: date.toLocaleString("en-US", {
      weekday: "long",
    }) as BaseDateDoc["dayName"],
    dayNumber: dayNumber as BaseDateDoc["dayNumber"],
    dateString: [
      date.getFullYear(),
      String(monthNumber).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-"),
    year: String(date.getFullYear()),
    date: new Date(date),
  };
}

export const yearlyHolidayUpdate = async () => {
  const dateDoc = await dbModel.date.findOne().lean<DateDBType>();

  const holidayDocMap: Map<string, DateDBType["yearlyHolidays"][number]> =
    new Map(
      dateDoc.yearlyHolidays.map((holiday) => [holiday.dateString, holiday]),
    );

  const needToAddDates = NSE_HOLIDAYS.reduce<DateDBType["yearlyHolidays"]>(
    (acc, holiday) => {
      if (!holidayDocMap.has(holiday.dateString)) {
        const formattedDoc = getFormatedDateDoc(new Date(holiday.dateString));
        acc.push({
          ...formattedDoc,
          nameOfTheHoliday: holiday.nameOfTheHoliday,
        });
      }

      return acc;
    },
    [] as DateDBType["yearlyHolidays"],
  );

  await dbModel.date.updateOne(
    {},
    {
      $push: {
        yearlyHolidays: {
          $each: needToAddDates,
        },
      },
    },
  );
};

export const specialTradingDayUpdate = async () => {
  const dateDoc = await dbModel.date.findOne().lean<DateDBType>();

  const specialTradingDocMap: Map<
    string,
    DateDBType["specialTradingDays"][number]
  > = new Map(
    dateDoc.specialTradingDays.map((holiday) => [holiday.dateString, holiday]),
  );

  const needToAddDates = NSE_SPECIAL_TRADING_SESSIONS.reduce<
    DateDBType["specialTradingDays"]
  >(
    (acc, holiday) => {
      if (!specialTradingDocMap.has(holiday.dateString)) {
        const formattedDoc = getFormatedDateDoc(new Date(holiday.dateString));
        acc.push({
          ...formattedDoc,
          nameOfTheHoliday: holiday.name,
          sessionType: holiday.sessionType,
          marketOpen: holiday.marketOpen,
          marketClose: holiday.marketClose,
        });
      }

      return acc;
    },
    [] as DateDBType["specialTradingDays"],
  );

  await dbModel.date.updateOne(
    {},
    {
      $push: {
        specialTradingDays: {
          $each: needToAddDates,
        },
      },
    },
  );
};

export async function updateDate(fromDate: Date, endDate: Date) {
  //   await yearlyHolidayUpdate();
  //   await specialTradingDayUpdate();
  const dateDoc = await dbModel.date.findOne();

  const workingDays = new Map<string, DateDBType["workingDays"][number]>(
    dateDoc.workingDays.map((holiday) => [holiday.dateString, holiday]),
  );
  const weekEndHolidays = new Map<string, DateDBType["workingDays"][number]>(
    dateDoc.weekEndHolidays.map((holiday) => [holiday.dateString, holiday]),
  );

  const specialTradingDays = new Set<string>(
    dateDoc.specialTradingDays.map((holiday) => holiday.dateString),
  );
  const yearlyHolidays = new Set<string>(
    dateDoc.yearlyHolidays.map((holiday) => holiday.dateString),
  );

  for (
    let date: Date = fromDate;
    date < endDate;
    date.setDate(date.getDate() + 1)
  ) {
    const baseDate: BaseDateDoc = getFormatedDateDoc(date);
    const dayOfWeek: number = date.getDay();

    // Saturday = 6, Sunday = 0

    if (dayOfWeek === 0 || dayOfWeek === 6) {
      weekEndHolidays.set(baseDate.dateString, baseDate);
      continue;
    }

    if (
      !(
        yearlyHolidays.has(baseDate.dateString) ||
        specialTradingDays.has(baseDate.dateString)
      )
    ) {
      workingDays.set(baseDate.dateString, baseDate);
    }
  }

  dateDoc.workingDays = [...workingDays.values()];
  dateDoc.weekEndHolidays = [...weekEndHolidays.values()];

  await dateDoc.save();
}

export const nseIndexExpairyDaysUpdate = async () => {
  const dateDoc = await dbModel.date.findOne().lean<DateDBType>();

  const nseIndexExpairyDayDocMap: Map<
    string,
    DateDBType["nseIndexExpairyDays"][number]
  > = new Map(
    dateDoc.nseIndexExpairyDays.map((holiday) => [holiday.dateString, holiday]),
  );

  const needToAddDates = NSE_INDEX_EXPIRY_DATE.reduce<
    DateDBType["nseIndexExpairyDays"]
  >(
    (acc, holiday) => {
      if (!nseIndexExpairyDayDocMap.has(holiday)) {
        const formattedDoc = getFormatedDateDoc(new Date(holiday));
        acc.push(formattedDoc);
      }

      return acc;
    },
    [] as DateDBType["nseIndexExpairyDays"],
  );

  await dbModel.date.updateOne(
    {},
    {
      $push: {
        nseIndexExpairyDays: {
          $each: needToAddDates,
        },
      },
    },
  );
};

export const nseStockExpairyDays = async () => {
  const dateDoc = await dbModel.date.findOne().lean<DateDBType>();

  const nseStockExpairyDaysMap: Map<
    string,
    DateDBType["nseStockExpairyDays"][number]
  > = new Map(
    dateDoc.nseStockExpairyDays.map((holiday) => [holiday.dateString, holiday]),
  );

  const needToAddDates = NSE_STOCK_EXPIRY_DATE.reduce<
    DateDBType["nseStockExpairyDays"]
  >(
    (acc, holiday) => {
      if (!nseStockExpairyDaysMap.has(holiday)) {
        const formattedDoc = getFormatedDateDoc(new Date(holiday));
        acc.push(formattedDoc);
      }

      return acc;
    },
    [] as DateDBType["nseStockExpairyDays"],
  );

  await dbModel.date.updateOne(
    {},
    {
      $push: {
        nseStockExpairyDays: {
          $each: needToAddDates,
        },
      },
    },
  );
};

// await updateDate(new Date("2024-01-01"), new Date("2026-12-31"));

// await nseStockExpairyDays();
// await nseIndexExpairyDaysUpdate();
