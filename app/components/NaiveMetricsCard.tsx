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

type StreamState = {
  buffer: string;
  data: ParsedMetrics | null;
  crashed: boolean;
};

const initialStreamState: StreamState = {
  buffer: "",
  data: null,
  crashed: false,
};

export const NaiveMetricsCard = ({
  streamKey,
  endpoint = "/api/stream-broken",
}: NaiveMetricsCardProps) => {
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

            try {
              const data = JSON.parse(buffer) as ParsedMetrics;
              return { buffer, data, crashed: false };
            } catch (error) {
              console.error(error);
              return { buffer, data: null, crashed: true };
            }
          });
        }
      });
    };

    void runStream();

    return () => {
      cancelled = true;
    };
  }, [streamKey, endpoint]);

  if (streamKey === 0) {
    return <MetricsCard />;
  }

  if (streamState.crashed) {
    return (
      <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed border-red-900/50 bg-red-950/20">
        <p className="font-mono text-sm text-red-500/70">
          JSON.parse() failed — check console for SyntaxError
        </p>
      </div>
    );
  }

  if (!streamState.data) {
    return <MetricsCard />;
  }

  return (
    <MetricsCard
      status={streamState.data.status}
      throughput={streamState.data.throughput}
      latency={streamState.data.latency}
      errorLog={streamState.data.errorLog}
    />
  );
};
