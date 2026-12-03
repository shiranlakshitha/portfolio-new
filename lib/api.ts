import type { Types } from "mongoose";
import { portfolio } from "@/data/portfolio";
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

async function queryWithFallback<T>(
  label: string,
  loader: () => Promise<T[]>,
  fallback: T[],
): Promise<T[]> {
  try {
    const db = await connectToDatabase();
    if (!db) {
      return fallback;
    }

    const items = await loader();
    return items.length > 0 ? items : fallback;
  } catch (error) {
    console.warn(`Unable to load ${label} from MongoDB. Using local content instead.`, error);
    return fallback;
  }
}

export function getProjects(): Promise<Project[]> {
  const fallback = portfolio.projects.filter((project) => project.enabled);

  return queryWithFallback(
    "projects",
    async () => {
      const docs = await ProjectModel.find({ enabled: { $ne: false } })
        .sort({ order: 1, createdAt: 1 })
        .lean<(LeanDoc & Omit<Project, "id">)[]>();
      return docs.map(serializeProject);
    },
    [...fallback],
  );
}

export function getTimelineEntries(): Promise<TimelineEntry[]> {
  return queryWithFallback(
    "timeline",
    async () => {
      const docs = await TimelineEntryModel.find()
        .sort({ order: 1, createdAt: 1 })
        .lean<(LeanDoc & Omit<TimelineEntry, "id">)[]>();
      return docs.map(serializeTimelineEntry);
    },
    [...portfolio.timeline],
  );
}
