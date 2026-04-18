"use client";

import { MOCK_CACHE_STATS } from "@/lib/mock";
import type { ClimatiqCacheStats } from "@/lib/types";

export function useCacheStats(): ClimatiqCacheStats {
  return MOCK_CACHE_STATS;
}
