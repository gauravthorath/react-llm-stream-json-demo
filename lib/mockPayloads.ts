export const MOCK_BROKEN_PAYLOADS = [
  '{"status": "processing", "latency":',
  '{"status": "processing", "latency": 142, "errorLog": ["timeout, retry',
  '{"status"',
  '{"status": "processing", "meta": {"region": "us-',
  '{"status": "completed", "throughput": 98.',
  "{",
] as const;

export const STREAM_DELTAS = [
  '{"status": "processing", "throughput": 42, "latency": 142',
  ', "errorLog": [',
  '"timeout, retry pending"',
  ', "connection reset"',
] as const;

export const STREAM_BROKEN_FINAL =
  '{"status": "completed", "latency": 89, "errorLog": [';

export const STREAM_FIXED_FINAL = "]}";
