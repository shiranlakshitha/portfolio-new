"use client";

import { Download } from "lucide-react";
import type { ResumeLink } from "@/lib/types";
import { useResume } from "@/lib/use-resume";

export function ResumeDownloadButton({ fallback }: { fallback?: ResumeLink }) {
  const resume = useResume(fallback);

  if (!resume?.url) {
    return null;
  }

  return (
    <a
      className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5"
      href={resume.url}
      target="_blank"
      rel="noreferrer"
      download
    >
      <Download className="size-4" aria-hidden="true" />
      {resume.label || "Download Resume"}
    </a>
  );
}
