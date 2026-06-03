"use client";

import { useEffect, useState } from "react";
import { parseStreamChunk } from "@/lib/parseStreamChunk";
import { readSseStream } from "@/lib/readSseStream";
import type { DashboardMetrics } from "@/lib/schemas";
import { MetricsCard } from "./MetricsCard";

type ResilientMetricsCardProps = {
  streamKey: number;
  endpoint?: string;
};

type StreamState = {
  buffer: string;
  snapshot: Partial<DashboardMetrics>;
};

const initialStreamState: StreamState = {
  buffer: "",
  snapshot: {},
};

export const ResilientMetricsCard = ({
  streamKey,
  endpoint = "/api/stream-broken",
}: ResilientMetricsCardProps) => {
  const [streamState, setStreamState] = useState<StreamState>(initialStreamState);

  useEffect(() => {
    if (streamKey === 0) {
      return;
    }

    let cancelled = false;

    const runStream = async () => {
      const response = await fetch(endpoint);

      await readSseStream(response, (delta) => {
        if (!cancelled) {
          setStreamState((current) => {
            const buffer = current.buffer + delta;
            const parsed = parseStreamChunk(buffer);
            const snapshot =
              Object.keys(parsed).length > 0 ? parsed : current.snapshot;

            return { buffer, snapshot };
          });
        }
      });
    };

    void runStream();

    return () => {
      cancelled = true;
    };
  }, [streamKey, endpoint]);

  const data = streamKey === 0 ? {} : streamState.snapshot;

  return (
    <MetricsCard
      status={data.status}
      throughput={data.throughput}
      latency={data.latency}
      errorLog={data.errorLog}
    />
  );
};
