import { parse, Allow } from "partial-json";
import { DashboardMetricsSchema, type DashboardMetrics } from "./schemas";

export const parseStreamChunk = (buffer: string): Partial<DashboardMetrics> => {
  const trimmed = buffer.trim();
  if (!trimmed) return {};

  try {
    const parsed = parse(trimmed, Allow.ALL);
    const result = DashboardMetricsSchema.partial().safeParse(parsed);
    if (result.success) {
      return result.data;
    }
    return {};
  } catch {
    return {};
  }
};
