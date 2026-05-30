# Architecture

## Overview

This demo contrasts two approaches to consuming streamed JSON from an LLM-style SSE endpoint in a React dashboard.

| Aspect | Naive (`JSON.parse`) | Resilient (`parseStreamChunk`) |
|--------|----------------------|--------------------------------|
| Partial JSON | Crashes with `SyntaxError` | Returns validated partial fields |
| Type safety | None — trusts raw parse | Zod `.partial().safeParse()` |
| Malformed trailing tokens | Fatal runtime error | Silently degrades to `{}` or last good partial |
| Error Boundary | Not used (intentional crash) | Wraps resilient panel as safety net |
| Stream source | `/api/stream-broken` | Same broken stream — proves resilience |

## Data Flow

```
SSE chunks → text buffer → parser → Zod validation → MetricsCard UI
```

1. **API route** emits Server-Sent Events with 200ms delay between JSON fragments.
2. **Client** accumulates fragments into a single string buffer.
3. **Parser** (`lib/parseStreamChunk.ts`) uses `partial-json` to parse incomplete JSON.
4. **Zod** validates only the fields present so far via `.partial().safeParse()`.
5. **MetricsCard** renders available fields; undefined fields show loading skeletons.

## Why `partial-json` Instead of Rolling Your Own

A naive "strip to last comma and append `}`" repair strategy fails when:

- A comma appears inside a string value (`"timeout, retry pending"`)
- Nested objects or arrays are cut mid-structure
- Floats are truncated (`98.`)

The `partial-json` library handles these edge cases. Do not roll your own JSON repair logic for production streams.

## Why `.partial().safeParse()` Instead of `.parse()`

Streaming data is **incomplete by definition**. Calling `DashboardMetricsSchema.parse()` would reject partial objects and force error handling on every chunk.

`.partial()` makes every field optional for validation purposes. `.safeParse()` returns a result object instead of throwing, keeping the render path stable.

## What the Error Boundary Does (and Doesn't)

`StreamErrorBoundary` catches **React render errors** in its child tree (e.g. if something downstream still throws).

It does **not**:

- Catch errors inside async `useEffect` callbacks
- Replace the need for a non-throwing parser
- Recover the naive panel — that panel is intentionally unwrapped so the crash is visible

## Non-Goals

- No real LLM API calls
- No authentication
- No persistence or database
- No Docker — runs entirely with `npm run dev`
