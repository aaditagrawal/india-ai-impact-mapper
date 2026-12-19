# AI Summit Mapper

A session browser and exhibitor directory for the India AI Impact Summit 2026. Built to make it easier to find sessions, filter by date/venue/topic, and look up exhibitor booth locations.

## Stack

- Next.js 16 with App Router
- React 19
- StyleX with extracted CSS
- Existing shadcn-derived components + Radix UI + Base UI
- Phosphor Icons
- TypeScript

## Setup

```bash
bun install
bun run dev
```

Open http://localhost:3000.

## Features

- Browse all summit sessions with filters for date, venue, time slot, and tags
- Search sessions by title or speaker name
- View exhibitor listings with booth and hall numbers
- Filter exhibitors by category (startups, government, academia, corporate, etc.)
- Past/upcoming session awareness

## Data

Session and exhibitor data lives in `/data/` as JSON files scraped from the official summit site. The types backing this data are in `/lib/types.ts`.

## Scripts

| Command         | What it does           |
| --------------- | ---------------------- |
| `bun run dev`   | Start dev server       |
| `bun run build` | Production build       |
| `bun run start` | Serve production build |
| `bun lint`      | Run Oxlint             |

## Verification

Run `bun test` for the data and filter regressions and `bun run verify -frame` for the bounded [TLA-ts](https://tla-ts.com) checks. The checker runs locally with Node.js. `-frame` prints the action domains and properties, and `-continue` in the script reports failures beyond the first one.

The models in `verification/` call the venue, exhibitor, session, time and command helpers directly. The venue table covers each distinct auditorium in the bundled schedule. The other models use small fixtures and boundary values. History, debounce and query changes model React events as atomic steps. Keep these actions in sync with the handlers. A pass covers the specified safety properties within those bounds only.

To test those events in Chromium, run `bunx playwright install chromium --only-shell`, then `bun run build && bun run start`. In a second terminal run `bun run test:browser` with the same `PORT` (default 3000).
