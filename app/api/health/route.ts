import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.MONGODB_URI?.trim()) {
    return NextResponse.json({
      ok: true,
      mode: "fallback",
      message: "MONGODB_URI is not configured; serving local fallback content.",
    });
  }

  try {
    await connectToDatabase();
    return NextResponse.json({
      ok: true,
      mode: "mongodb",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Database connection failed";
    return NextResponse.json({ ok: false, mode: "error", message }, { status: 503 });
  }
}
