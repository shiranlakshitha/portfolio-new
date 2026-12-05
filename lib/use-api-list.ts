"use client";

import { useEffect, useState } from "react";
import type { ApiResponse } from "@/lib/types";

type ApiListState<T> = {
  data: T[];
  loading: boolean;
  error: string | null;
};

export function useApiList<T>(endpoint: string): ApiListState<T> {
  const [state, setState] = useState<ApiListState<T>>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(endpoint, {
          cache: "no-store",
          signal: controller.signal,
        });

        const payload = (await response.json().catch(() => null)) as
          | (ApiResponse<T> & { error?: string })
          | null;

        if (!response.ok) {
          throw new Error(payload && !Array.isArray(payload) && payload.error ? payload.error : `API returned ${response.status}`);
        }

        const items = Array.isArray(payload) ? payload : payload?.data ?? [];
        setState({ data: items, loading: false, error: null });
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }
        const message = error instanceof Error ? error.message : "Failed to load data from API";
        setState({ data: [], loading: false, error: message });
      }
    }

    load();

    return () => {
      controller.abort();
    };
  }, [endpoint]);

  return state;
}
