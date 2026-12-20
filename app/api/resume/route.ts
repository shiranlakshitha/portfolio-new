import { NextResponse } from "next/server";
import { getResume } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getResume();
    return NextResponse.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to load resume";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
