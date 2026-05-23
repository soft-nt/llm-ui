# Copilot Instructions

## Project

**llm-ui** — a chat UI where users submit JSON data and a Google Gemini agent generates shadcn/ui components from it at runtime.

## ⚠️ Next.js Version Warning

Uses **Next.js 16** (React 19) — has breaking changes. Read `node_modules/next/dist/docs/` when in doubt; heed deprecation notices.

## Stack

| | |
|---|---|
| Framework | Next.js 16, App Router, RSC enabled |
| Language | TypeScript |
| Styling | Tailwind CSS v4 — CSS-first, no `tailwind.config.js` |
| Components | shadcn/ui (style: `base-nova`, base: `neutral`, CSS vars) |
| AI | Vercel AI SDK (`ai` + `@ai-sdk/google`) → Gemini |
| Icons | lucide-react |

## Commands

```bash
npm run dev    # dev server
npm run build  # production build
npm run lint   # ESLint
```

## Structure

```
src/
  app/          # Routes, layouts, API route handlers
  components/
    ui/         # shadcn/ui primitives — auto-generated, do not hand-edit
  data/         # Static JSON sample data (e.g. data1.json)
  lib/utils.ts  # cn() helper
  hooks/        # Custom hooks
```

## Sample Data

`src/data/data1.json` — hotel pricing data used on the home page:
- `hotelId`, `hotelName`, `currentPrice` (number, USD)
- `priceHistory` — array of `{ date: string (ISO 8601 UTC), price: number }` for the past 6 months

## Home Page (`src/app/page.tsx`)

A `"use client"` page that composes shadcn/ui primitives inline (no separate component files):
1. **Collapsible JSON viewer** (top) — shows raw `data1.json` pretty-printed in a dark `ScrollArea`; togglable with a `ChevronsUpDown` button
2. **Hotel Card** — hotel name, ID, current price, trending badge, and a 6-month price history **line chart** (recharts via shadcn `chart`)

Installed shadcn components: `card`, `chart`, `badge`, `separator`, `collapsible`, `scroll-area`

> ⚠️ This project uses `@base-ui/react` under the hood for some shadcn components (e.g. `Collapsible`). These components do NOT support the `asChild` prop — render triggers directly instead.

## Data Flow

User JSON + prompt → `src/app/api/` route handler → Gemini (`streamText` / `streamObject`) → rendered UI in chat.

## Key Rules

- Use `cn()` from `@/lib/utils` for all className merging.
- Default to **Server Components**; add `"use client"` only for hooks/events/browser APIs.
- LLM calls stay server-side — never expose `GOOGLE_GENERATIVE_AI_API_KEY` to the client.
- `@/` maps to `src/` — always use it for imports.
- Theme tokens and Tailwind customization go in `src/app/globals.css` only.

## References

- [shadcn/ui — CLI, components, theming, dark mode](.github/docs/shadcn-ui.md)
- [Vercel AI SDK + Gemini — streaming, structured output, client hooks](.github/docs/ai-sdk.md)
