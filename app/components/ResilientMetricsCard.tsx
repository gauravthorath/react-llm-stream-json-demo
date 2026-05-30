"use client";

import { useEffect, useState } from "react";
import { parseStreamChunk } from "@/lib/parseStreamChunk";
import { readSseStream } from "@/lib/readSseStream";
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

  useEffect(() => {
    if (streamKey === 0) {
      setBuffer("");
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

  const data = parseStreamChunk(buffer);

  return (
    <MetricsCard
      status={data.status}
      throughput={data.throughput}
      latency={data.latency}
      errorLog={data.errorLog}
    />
  );
};
