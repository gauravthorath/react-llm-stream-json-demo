"use client";

import { useEffect, useState } from "react";
import { MetricsCard } from "./MetricsCard";
import { readSseStream } from "@/lib/readSseStream";

type NaiveMetricsCardProps = {
  streamKey: number;
  endpoint?: string;
};

export const NaiveMetricsCard = ({
  streamKey,
  endpoint = "/api/stream-broken",
}: NaiveMetricsCardProps) => {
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

  if (!buffer) {
    return <MetricsCard />;
  }

  const data = JSON.parse(buffer) as {
    status?: string;
    throughput?: number;
    latency?: number;
    errorLog?: string[];
  };

  return (
    <MetricsCard
      status={data.status}
      throughput={data.throughput}
      latency={data.latency}
      errorLog={data.errorLog}
    />
  );
};
