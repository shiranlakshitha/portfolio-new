import { Schema, model, models, type InferSchemaType } from "mongoose";

const resumeSchema = new Schema(
  {
    key: { type: String, required: true, trim: true, unique: true, default: "primary" },
    url: { type: String, default: "", trim: true },
    label: { type: String, required: true, trim: true, default: "Resume" },
    enabled: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

export type ResumeDocument = InferSchemaType<typeof resumeSchema>;

export const ResumeModel = models.Resume || model("Resume", resumeSchema);
