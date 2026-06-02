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

export const ResilientMetricsCard = ({
  streamKey,
  endpoint = "/api/stream-broken",
}: ResilientMetricsCardProps) => {
  const [buffer, setBuffer] = useState("");
  const [data, setData] = useState<Partial<DashboardMetrics>>({});

  useEffect(() => {
    if (streamKey === 0) {
      setBuffer("");
      setData({});
      return;
    }

    let cancelled = false;
    setBuffer("");

    const runStream = async () => {
      const response = await fetch(endpoint);

      await readSseStream(response, (delta) => {
        if (!cancelled) {
          setBuffer((current) => current + delta);
        }
      });
    };

    void runStream();

    return () => {
      cancelled = true;
    };
  }, [streamKey, endpoint]);

  useEffect(() => {
    const next = parseStreamChunk(buffer);
    // Keep the last valid snapshot so malformed trailing chunks don't blank the UI.
    if (Object.keys(next).length > 0) {
      setData(next);
    }
  }, [buffer]);

  return (
    <MetricsCard
      status={data.status}
      throughput={data.throughput}
      latency={data.latency}
      errorLog={data.errorLog}
    />
  );
};
