import {
  createMetricsStream,
  streamResponseHeaders,
} from "@/lib/streamRoute";

export const GET = async () => {
  return new Response(createMetricsStream("broken"), {
    headers: streamResponseHeaders,
  });
};
