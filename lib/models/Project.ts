import { Schema, model, models, type InferSchemaType } from "mongoose";
import { PROJECT_ACCENTS, PROJECT_STATUSES } from "@/lib/types";

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, unique: true },
    description: { type: String, required: true, trim: true },
    technologies: { type: [String], default: [] },
    flow: { type: [String], default: [] },
    status: {
      type: String,
      enum: PROJECT_STATUSES,
      required: true,
      default: "In progress",
    },
    accent: {
      type: String,
      enum: PROJECT_ACCENTS,
      required: true,
      default: "cloud",
    },
    featured: { type: Boolean, default: false },
    enabled: { type: Boolean, default: true },
    repositoryUrl: { type: String, default: "", trim: true },
    liveUrl: { type: String, default: "", trim: true },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
);

export type ProjectDocument = InferSchemaType<typeof projectSchema>;

export const ProjectModel = models.Project || model("Project", projectSchema);
