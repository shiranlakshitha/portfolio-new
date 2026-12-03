import { Schema, model, models, type InferSchemaType } from "mongoose";
import { TIMELINE_TYPES } from "@/lib/types";

const timelineEntrySchema = new Schema(
  {
    type: {
      type: String,
      enum: TIMELINE_TYPES,
      required: true,
    },
    organization: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    date: { type: String, default: "", trim: true },
    summary: { type: String, required: true, trim: true },
    highlights: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
);

timelineEntrySchema.index({ type: 1, organization: 1, role: 1 }, { unique: true });

export type TimelineEntryDocument = InferSchemaType<typeof timelineEntrySchema>;

export const TimelineEntryModel =
  models.TimelineEntry || model("TimelineEntry", timelineEntrySchema);
