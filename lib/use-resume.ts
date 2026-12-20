"use client";

import { useEffect, useState } from "react";
import type { ResumeLink } from "@/lib/types";

export function useResume(fallback?: ResumeLink): ResumeLink | null {
  const [resume, setResume] = useState<ResumeLink | null>(fallback ?? null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch("/api/resume", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;

        const payload = (await response.json().catch(() => null)) as { data?: ResumeLink | null } | null;
        if (payload && "data" in payload) {
          setResume(payload.data ?? null);
        }
      } catch {
        // Keep fallback if API/DB is unavailable
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return resume;
}
