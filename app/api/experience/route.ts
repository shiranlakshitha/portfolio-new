import { NextResponse } from "next/server";
import { getTimelineEntries } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getTimelineEntries();
    return NextResponse.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load experience";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
