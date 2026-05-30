"use client";

import { useState } from "react";
import { NaiveMetricsCard } from "./components/NaiveMetricsCard";
import { NaivePanelBoundary } from "./components/NaivePanelBoundary";
import { ResilientMetricsCard } from "./components/ResilientMetricsCard";
import { StreamErrorBoundary } from "./components/StreamErrorBoundary";

export default function Home() {
  const [streamKey, setStreamKey] = useState(0);

  const handleRun = () => {
    setStreamKey((current) => current + 1);
  };

  const handleReset = () => {
    setStreamKey(0);
  };

  return (
    <div className="min-h-full px-6 py-10">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-mono text-xl tracking-tight">
          &gt; _ GT — Stream Parser Demo
        </h1>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleRun}
            className="rounded-md bg-emerald-600 px-4 py-2 font-mono text-sm text-white transition hover:bg-emerald-500"
          >
            Run Stream
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-md border border-zinc-700 px-4 py-2 font-mono text-sm text-zinc-300 transition hover:border-zinc-500 hover:text-white"
          >
            Reset
          </button>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border-2 border-red-900/60 bg-zinc-950/50 p-6">
          <p className="mb-4 font-mono text-sm text-red-400">
            ❌ Native JSON.parse()
          </p>
          <NaivePanelBoundary resetKey={streamKey}>
            <NaiveMetricsCard streamKey={streamKey} />
          </NaivePanelBoundary>
        </section>

        <section className="rounded-xl border-2 border-emerald-900/60 bg-zinc-950/50 p-6">
          <p className="mb-4 font-mono text-sm text-emerald-400">
            ✅ parseStreamChunk() + Zod
          </p>
          <StreamErrorBoundary key={streamKey}>
            <ResilientMetricsCard streamKey={streamKey} />
          </StreamErrorBoundary>
        </section>
      </div>
    </div>
  );
}
