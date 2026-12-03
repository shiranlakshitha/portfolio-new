import { NextResponse } from "next/server";
import { getProjects } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getProjects();
  return NextResponse.json({ data });
}
