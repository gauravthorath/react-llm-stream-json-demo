import { z } from "zod";

export const DashboardMetricsSchema = z.object({
  status: z.enum(["idle", "processing", "completed"]),
  throughput: z.number().optional(),
  latency: z.number().optional(),
  errorLog: z.array(z.string()).optional(),
});

export type DashboardMetrics = z.infer<typeof DashboardMetricsSchema>;
