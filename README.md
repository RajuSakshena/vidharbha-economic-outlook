# VIA District Intelligence — Self-contained dashboard pages

## Page editing model
Each dashboard is implemented in one source file under `src/pages/`:

- `home.tsx` — overview, map interaction, KPI cards and story navigation.
- `establishment-indicators.tsx`
- `credit-plan.tsx`
- `uam-msme.tsx`
- `uam-msme-units.tsx`

Each page contains its own page layout, page-specific state and filters, shared chart primitives it uses, district map/profile presentation, hover/focus tooltip logic, storytelling text, and the complete page CSS. Dashboard pages do **not** import `Shell.tsx`, `Visuals.tsx`, `Map.tsx`, `core.ts`, or a shared stylesheet. Those shared implementation files have been removed from `src/`.

The app entry point `src/main.tsx` is intentionally kept small: it only provides hash routing, lazy page loading, package font loading and the global top bar. React and D3 are installed npm dependencies, not local dashboard source files.

## Data assets
The original source JSON and geographic GeoJSON remain under `public/data/` so they remain auditable, can be updated independently, and are not duplicated inside TSX files. This is the only project-file data dependency for dashboards. The UI/data logic for a dashboard is all in its `src/pages/<page>.tsx` file.

## Commands

```bash
npm install
npm run dev
npm run validate:data
npm run build
```

## Notes
- The project is focused on the 11 Vidarbha districts in the map.
- Reporting periods differ by source and must remain visible in the UI.
- Missing values remain unavailable, not zero.
- UAM files are filtered to Maharashtra before selecting Vidarbha districts.
- Source caveats are preserved in each page's methodology section.

## Vidarbha regional dashboards

The project is scoped to the 11 Vidarbha districts: Akola, Amravati, Bhandara, Buldhana, Chandrapur, Gadchiroli, Gondia, Nagpur, Wardha, Washim and Yavatmal. Each dataset is presented on its own independent dashboard page with its own filters, KPIs, rankings, source-data table and methodology notes; no datasets are merged into a combined measure.

- `#/real-gddp` — Real GDDP, constant 2011–12 prices, 2022–23 to 2024–25
- `#/district-exports` — District exports, 2025 and 2026 YTD
- `#/factory-statistics` — Working factories and workers, 2012
- `#/mining-quarrying` — Sixth Economic Census 2013, Table 4.5
- `#/manufacturing-employment` — Sixth Economic Census 2013, Table 4.6
- `#/upi-statistics` — UPI monthly statistics, January–October 2026

The homepage links to each dashboard separately. `#/maharashtra-economy` is retained as a directory page only. UPI January–February state-level records are clearly separated from March–October district-level records.
