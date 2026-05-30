import {
  STREAM_BROKEN_FINAL,
  STREAM_DELTAS,
  STREAM_FIXED_FINAL,
} from "./mockPayloads";

const CHUNK_DELAY_MS = 200;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const encodeSse = (payload: string) => `data: ${payload}\n\n`;

export const createMetricsStream = (mode: "broken" | "fixed") => {
  const encoder = new TextEncoder();

  return new ReadableStream({
    async start(controller) {
      for (const delta of STREAM_DELTAS) {
        controller.enqueue(encoder.encode(encodeSse(delta)));
        await sleep(CHUNK_DELAY_MS);
      }

      const finalChunk =
        mode === "broken" ? STREAM_BROKEN_FINAL : STREAM_FIXED_FINAL;
      controller.enqueue(encoder.encode(encodeSse(finalChunk)));
      await sleep(CHUNK_DELAY_MS);

      controller.close();
    },
  });
};

export const streamResponseHeaders = {
  "Content-Type": "text/event-stream",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
};
