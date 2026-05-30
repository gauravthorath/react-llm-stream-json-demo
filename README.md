# react-llm-stream-json-demo

**Why Your React Frontend Crashes When an LLM Streams Malformed JSON**

A side-by-side Next.js demo: native `JSON.parse()` vs a resilient `partial-json` + Zod pipeline for real-time AI streaming dashboards.

🎬 [Watch the video](https://youtube.com/@gauravthorath) *(link your YouTube upload here)*

## Prerequisites

- Node.js 18+
- No API keys or environment variables required

## Setup

```bash
git clone https://github.com/gauravthorath/react-llm-stream-json-demo.git
cd react-llm-stream-json-demo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Repo Layout

```
react-llm-stream-json-demo/
├── app/
│   ├── page.tsx                    # Split-screen demo dashboard
│   ├── components/
│   │   ├── MetricsCard.tsx         # Shared metrics UI
│   │   ├── NaiveMetricsCard.tsx    # Crashes on partial JSON
│   │   ├── ResilientMetricsCard.tsx
│   │   └── StreamErrorBoundary.tsx
│   └── api/
│       ├── stream-broken/route.ts  # Malformed SSE stream
│       └── stream-fixed/route.ts   # Well-formed SSE stream
├── lib/
│   ├── parseStreamChunk.ts         # partial-json + Zod
│   ├── schemas.ts
│   └── mockPayloads.ts
└── mock/
    └── mockBrokenPayload.json      # Malformed payloads for local testing
```

## Running the Demo

1. Start the dev server: `npm run dev`
2. Click **Run Stream** — both panels fetch from `/api/stream-broken`
3. **Left panel** — `JSON.parse()` throws; the component tree crashes (check browser console)
4. **Right panel** — `parseStreamChunk()` updates progressively with partial validated data
5. Click **Reset** to re-run the demo

### API Routes (browser test)

- [http://localhost:3000/api/stream-broken](http://localhost:3000/api/stream-broken) — SSE with malformed final chunk
- [http://localhost:3000/api/stream-fixed](http://localhost:3000/api/stream-fixed) — SSE with valid completion

### Parser Smoke Test

```bash
npx tsx -e "
import { parseStreamChunk } from './lib/parseStreamChunk';
import { MOCK_BROKEN_PAYLOADS } from './lib/mockPayloads';
for (const p of MOCK_BROKEN_PAYLOADS) {
  const r = parseStreamChunk(p);
  console.log(JSON.stringify(r));
}
"
```

Each payload should return partial data or `{}` — never throw.

## Stack

- Next.js App Router
- TypeScript
- Zod
- [partial-json](https://www.npmjs.com/package/partial-json)
- Tailwind CSS

See [ARCHITECTURE.md](./ARCHITECTURE.md) for design decisions.

## License

MIT
