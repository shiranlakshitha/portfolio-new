import mongoose from "mongoose";
import { portfolio } from "@/data/portfolio";
import { ProjectModel } from "@/lib/models/Project";
import { TimelineEntryModel } from "@/lib/models/TimelineEntry";
import { connectToDatabase } from "@/lib/mongodb";

async function seed() {
  const db = await connectToDatabase();
  if (!db) {
    console.error("MONGODB_URI is not set. Add it to .env.local before running the seed script.");
    process.exitCode = 1;
    return;
  }

  const projectOps = portfolio.projects.map((project, index) => ({
    updateOne: {
      filter: { title: project.title },
      update: {
        $set: {
          ...project,
          technologies: [...project.technologies],
          flow: [...project.flow],
          order: index,
        },
      },
      upsert: true,
    },
  }));

  const timelineOps = portfolio.timeline.map((entry, index) => ({
    updateOne: {
      filter: {
        type: entry.type,
        organization: entry.organization,
        role: entry.role,
      },
      update: {
        $set: {
          ...entry,
          highlights: [...entry.highlights],
          order: index,
        },
      },
      upsert: true,
    },
  }));

  const [projectResult, timelineResult] = await Promise.all([
    ProjectModel.bulkWrite(projectOps),
    TimelineEntryModel.bulkWrite(timelineOps),
  ]);

  console.log(
    `Seeded projects (upserted: ${projectResult.upsertedCount}, modified: ${projectResult.modifiedCount}, matched: ${projectResult.matchedCount})`,
  );
  console.log(
    `Seeded timeline entries (upserted: ${timelineResult.upsertedCount}, modified: ${timelineResult.modifiedCount}, matched: ${timelineResult.matchedCount})`,
  );
}

seed()
  .catch((error) => {
    console.error("Failed to seed MongoDB:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
