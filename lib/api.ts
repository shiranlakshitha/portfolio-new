import type { Types } from "mongoose";
import { ProjectModel } from "@/lib/models/Project";
import { TimelineEntryModel } from "@/lib/models/TimelineEntry";
import { connectToDatabase } from "@/lib/mongodb";
import type { Project, TimelineEntry } from "@/lib/types";

type LeanDoc = {
  _id: Types.ObjectId | string;
};

function serializeProject(doc: LeanDoc & Omit<Project, "id">): Project {
  return {
    id: String(doc._id),
    title: doc.title,
    description: doc.description,
    technologies: [...doc.technologies],
    flow: [...doc.flow],
    status: doc.status,
    accent: doc.accent,
    featured: doc.featured,
    enabled: doc.enabled ?? true,
    repositoryUrl: doc.repositoryUrl ?? "",
    liveUrl: doc.liveUrl ?? "",
    order: doc.order,
  };
}

function serializeTimelineEntry(doc: LeanDoc & Omit<TimelineEntry, "id">): TimelineEntry {
  return {
    id: String(doc._id),
    type: doc.type,
    organization: doc.organization,
    role: doc.role,
    date: doc.date ?? "",
    summary: doc.summary,
    highlights: [...doc.highlights],
    order: doc.order,
  };
}

export async function getProjects(): Promise<Project[]> {
  await connectToDatabase();

  const docs = await ProjectModel.find({ enabled: { $ne: false } })
    .sort({ order: 1, createdAt: 1 })
    .lean<(LeanDoc & Omit<Project, "id">)[]>();

  return docs.map(serializeProject);
}

export async function getTimelineEntries(): Promise<TimelineEntry[]> {
  await connectToDatabase();

  const docs = await TimelineEntryModel.find()
    .sort({ order: 1, createdAt: 1 })
    .lean<(LeanDoc & Omit<TimelineEntry, "id">)[]>();

  return docs.map(serializeTimelineEntry);
}
