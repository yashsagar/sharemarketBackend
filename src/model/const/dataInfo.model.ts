import { Schema } from "mongoose";
import {
  DAYS,
  DAYS_NUMBER,
  MONTH_NUMBER,
  MONTHS,
  type DateDBType,
} from "../../constData/shareMarket/dateInfo.const.js";
import { mainDB } from "../../config/dbConnection.js";

const dateSchema = new Schema(
  {
    monthName: {
      type: String,
      enum: MONTHS,
      required: true,
    },
    monthNumber: {
      type: Number,
      enum: MONTH_NUMBER,
      required: true,
    },
    dayName: {
      type: String,
      enum: DAYS,
      required: true,
    },
    dayNumber: {
      type: Number,
      enum: DAYS_NUMBER,
      required: true,
    },
    dateString: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    _id: false,
  },
);

// Schema for yearly holidays
const yearlyHolidaySchema = new Schema(
  {
    monthName: {
      type: String,
      enum: MONTHS,
      required: true,
    },
    monthNumber: {
      type: Number,
      enum: MONTH_NUMBER,
      required: true,
    },
    dayName: {
      type: String,
      enum: DAYS,
      required: true,
    },
    dayNumber: {
      type: Number,
      enum: DAYS_NUMBER,
      required: true,
    },
    dateString: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    nameOfTheHoliday: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const specialTradingSchema = new Schema(
  {
    monthName: {
      type: String,
      enum: MONTHS,
      required: true,
    },
    monthNumber: {
      type: Number,
      enum: MONTH_NUMBER,
      required: true,
    },
    dayName: {
      type: String,
      enum: DAYS,
      required: true,
    },
    dayNumber: {
      type: Number,
      enum: DAYS_NUMBER,
      required: true,
    },
    dateString: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    nameOfTheHoliday: {
      type: String,
      trim: true,
    },
    sessionType: {
      type: String,
      trim: true,
    },
    marketOpen: {
      type: String,
      trim: true,
    },
    marketClose: {
      type: String,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

// Main schema
const dateDBSchema = new Schema<DateDBType>(
  {
    workingDays: {
      type: [dateSchema],
      default: [],
    },
    weekEndHolidays: {
      type: [dateSchema],
      default: [],
    },
    specialTradingDays: {
      type: [specialTradingSchema],
      default: [],
    },
    yearlyHolidays: {
      type: [yearlyHolidaySchema],
      default: [],
    },
    nseIndexExpairyDays: {
      type: [dateSchema],
      default: [],
    },
    nseStockExpairyDays: {
      type: [dateSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export const dateModel = mainDB.model<DateDBType>("date", dateDBSchema);
