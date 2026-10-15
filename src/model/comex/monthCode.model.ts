import { Schema } from "mongoose";
import type { MonthCodeDBType } from "../../types/dbTypes/comex/monthCode.type.js";

export const MonthCodeDBSchema = new Schema<MonthCodeDBType>(
  {
    january: {
      type: String,
      enum: ["F"],
      required: true,
    },

    february: {
      type: String,
      enum: ["G"],
      required: true,
    },

    march: {
      type: String,
      enum: ["H"],
      required: true,
    },

    april: {
      type: String,
      enum: ["J"],
      required: true,
    },

    may: {
      type: String,
      enum: ["K"],
      required: true,
    },

    june: {
      type: String,
      enum: ["M"],
      required: true,
    },

    july: {
      type: String,
      enum: ["N"],
      required: true,
    },

    august: {
      type: String,
      enum: ["Q"],
      required: true,
    },

    september: {
      type: String,
      enum: ["U"],
      required: true,
    },

    october: {
      type: String,
      enum: ["V"],
      required: true,
    },

    november: {
      type: String,
      enum: ["X"],
      required: true,
    },

    december: {
      type: String,
      enum: ["Z"],
      required: true,
    },
  },
  {
    _id: false,
    timestamps: false,
    strict: "throw",
  },
);
