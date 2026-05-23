# Vercel AI SDK + Gemini Reference

## Setup

API key in `.env.local`:
```
GOOGLE_GENERATIVE_AI_API_KEY=...
```

## Core Usage

Always use `@ai-sdk/google` — not the raw `@google/generative-ai` package.

```ts
import { google } from "@ai-sdk/google"
import { streamText, streamObject } from "ai"
```

### Streaming text (chat responses)
```ts
// src/app/api/chat/route.ts
import { google } from "@ai-sdk/google"
import { streamText } from "ai"

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = streamText({
    model: google("gemini-2.0-flash"),
    messages,
  })

  return result.toDataStreamResponse()
}
```

### Structured JSON output (UI generation)
```ts
import { google } from "@ai-sdk/google"
import { streamObject } from "ai"
import { z } from "zod"

const result = streamObject({
  model: google("gemini-2.0-flash"),
  schema: z.object({
    component: z.string(),
    props: z.record(z.unknown()),
  }),
  prompt: "Generate a UI component for this data: ...",
})
```

## Rules

- LLM calls must live in **Server Components or Route Handlers** — never in `"use client"` files.
- Use `result.toDataStreamResponse()` for streaming to the client.
- Use `useChat` from `ai/react` on the client side to consume streams.

```tsx
"use client"
import { useChat } from "ai/react"

export function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat({
    api: "/api/chat",
  })
  // ...
}
```
