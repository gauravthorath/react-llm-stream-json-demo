"use client";

import { useEffect, useState } from "react";
import { MetricsCard } from "./MetricsCard";
import { readSseStream } from "@/lib/readSseStream";

type ParsedMetrics = {
  status?: string;
  throughput?: number;
  latency?: number;
  errorLog?: string[];
};

type NaiveMetricsCardProps = {
  streamKey: number;
  endpoint?: string;
};

export const NaiveMetricsCard = ({
  streamKey,
  endpoint = "/api/stream-broken",
}: NaiveMetricsCardProps) => {
  const [buffer, setBuffer] = useState("");
  const [data, setData] = useState<ParsedMetrics | null>(null);
  const [crashed, setCrashed] = useState(false);

  useEffect(() => {
    if (streamKey === 0) {
      setBuffer("");
      setData(null);
      setCrashed(false);
      return;
    }

    let cancelled = false;
    setBuffer("");
    setData(null);
    setCrashed(false);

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
    if (!buffer) {
      setData(null);
      setCrashed(false);
      return;
    }

    try {
      setData(JSON.parse(buffer) as ParsedMetrics);
      setCrashed(false);
    } catch (error) {
      console.error(error);
      setCrashed(true);
      setData(null);
    }
  }, [buffer]);

  if (crashed) {
    return (
      <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed border-red-900/50 bg-red-950/20">
        <p className="font-mono text-sm text-red-500/70">
          JSON.parse() failed — check console for SyntaxError
        </p>
      </div>
    );
  }

  if (!data) {
    return <MetricsCard />;
  }

  return (
    <MetricsCard
      status={data.status}
      throughput={data.throughput}
      latency={data.latency}
      errorLog={data.errorLog}
    />
  );
};
