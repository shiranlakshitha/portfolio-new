import { NextResponse } from "next/server";
import { getTimelineEntries } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getTimelineEntries();
  return NextResponse.json({ data });
}
