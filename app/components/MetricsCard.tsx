type MetricsCardProps = {
  status?: string;
  throughput?: number;
  latency?: number;
  errorLog?: string[];
};

const MetricRow = ({
  label,
  value,
  loading,
}: {
  label: string;
  value?: string;
  loading: boolean;
}) => (
  <div className="flex items-center justify-between border-b border-zinc-800 py-3 last:border-b-0">
    <span className="text-sm text-zinc-400">{label}</span>
    {loading ? (
      <span className="h-4 w-24 animate-pulse rounded bg-zinc-800" />
    ) : (
      <span className="font-mono text-sm text-emerald-400">{value ?? "—"}</span>
    )}
  </div>
);

export const MetricsCard = ({
  status,
  throughput,
  latency,
  errorLog,
}: MetricsCardProps) => {
  const loading =
    status === undefined &&
    throughput === undefined &&
    latency === undefined &&
    errorLog === undefined;

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-5 shadow-lg">
      <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-emerald-500">
        Dashboard Metrics
      </h3>
      <MetricRow label="Status" value={status} loading={loading} />
      <MetricRow
        label="Throughput"
        value={throughput !== undefined ? `${throughput} req/s` : undefined}
        loading={loading}
      />
      <MetricRow
        label="Latency"
        value={latency !== undefined ? `${latency} ms` : undefined}
        loading={loading}
      />
      <MetricRow
        label="Error Log"
        value={
          errorLog && errorLog.length > 0 ? errorLog.join(", ") : undefined
        }
        loading={loading}
      />
    </div>
  );
};
