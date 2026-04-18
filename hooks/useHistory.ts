"use client";

import { MOCK_ROWS } from "@/lib/mock";
import type { ViewRow } from "@/lib/types";

export function useHistory(): ViewRow[] {
  return MOCK_ROWS;
}
