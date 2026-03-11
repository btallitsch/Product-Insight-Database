# Product Insight Database

A structured knowledge system for product teams to capture, organize, and retrieve customer insights, product discoveries, and user feedback — before they get lost between sprints.

## Features

- **Structured Insights** — Every insight includes an observation, supporting evidence, source type, and confidence level
- **Rich Filtering** — Filter by category, confidence level, source type, or free-text search across all fields
- **Confidence Levels** — Track from `Low` hypothesis → `Validated` finding
- **Evidence Tracking** — Link each insight to specific data points (interviews, analytics, surveys, etc.)
- **Persistent Storage** — Data saved to localStorage; seeded with sample insights on first run
- **Add / Edit / Delete** — Full CRUD via modal forms with validation

## Tech Stack

- React 18 + TypeScript
- Vite
- CSS custom properties (no CSS framework)
- `uuid` for ID generation

## Project Structure

```
src/
├── types/
│   └── insight.ts          # All TypeScript interfaces, enums, and display labels
├── hooks/
│   ├── useInsights.ts      # CRUD logic + localStorage persistence
│   └── useFilters.ts       # Filter/search/sort logic (pure derived state)
├── utils/
│   ├── storage.ts          # localStorage read/write helpers
│   └── formatters.ts       # Display formatting utilities
├── data/
│   └── sampleInsights.ts   # Seed data for first-run experience
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # App title, count, new insight button
│   │   └── Sidebar.tsx      # Stats panel (KPIs, category/confidence breakdown)
│   ├── filters/
│   │   └── FilterBar.tsx    # Search input + dropdown filters
│   ├── insights/
│   │   ├── InsightCard.tsx  # Card in the grid view
│   │   ├── InsightList.tsx  # Grid container + empty state
│   │   ├── InsightDetail.tsx # Full detail view (inside modal)
│   │   └── InsightForm.tsx  # Add/edit form (inside modal)
│   └── ui/
│       ├── Badge.tsx        # Confidence / category / source / tag badges
│       ├── Button.tsx       # Primary / secondary / ghost / danger variants
│       └── Modal.tsx        # Accessible modal wrapper
└── styles/
    └── index.css            # All styles via CSS custom properties
```

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Architecture Notes

- **Hooks own logic** — `useInsights` and `useFilters` contain all business logic. Components are purely presentational.
- **Types are the contract** — `src/types/insight.ts` is the single source of truth for data shapes, enums, and display labels.
- **Utilities are pure functions** — `formatters.ts` and `storage.ts` have no side effects beyond their single responsibility.
- **No external UI library** — All styling is hand-crafted CSS with design tokens via CSS custom properties.

## Extending

To add a new source type, open `src/types/insight.ts` and add it to:
1. The `InsightSource` union type
2. The `SOURCE_LABELS` map

That's it — the form select, filter dropdown, and badges all derive from those maps automatically.
