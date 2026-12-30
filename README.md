# 3D Print Costing

An offline-capable, installable Progressive Web App (PWA) for estimating 3D-print production costs and pricing in Philippine pesos.

## Included
- Step-by-step costing workflow (product details, reference images, slicer values, per-piece extras, summary)
- Filament costing by color/material and per-color price per kg
- Electricity and printer depreciation allocation across plate quantity
- Per-piece hardware, packaging and labor (labor entered for each costing)
- Suggested retail and configurable bulk discount brackets
- Order quote with shareable customer image, edit and reprice, filament library, backup reminder, sliced-file import
- Local product records, profit analysis, JSON backup/restore and CSV export
- Offline caching through a service worker

## Run locally
For a quick preview, open `index.html` in a modern browser. PWA installation and offline caching require serving the folder over HTTPS or localhost.

## Install on Android

**Important:** Upload the *contents* of the `3d-print-costing` folder to the root of the GitHub repository (so `index.html` and `manifest.webmanifest` sit beside each other). Do not upload the parent folder as an extra nested directory.
1. Upload the contents of this folder to a GitHub repository.
2. Enable GitHub Pages for the repository (Deploy from a branch, `main`, root).
3. Open the published HTTPS Pages URL in Chrome on Android.
4. Open Chrome's menu and choose **Install app** or **Add to Home screen**.

## Cost model (v1.1.0)
- Print cost per plate = filament + electricity + depreciation + maintenance
- Failed-print allowance = print cost x f / (1 - f), where f is the failure rate (default 5%)
- Cost per piece = (print cost + allowance) / pieces per plate + hardware + packaging + labor
- Retail = cost x markup (default 2), rounded up to the chosen step (default P10); markup on labor can be turned off
- Channel price = price / (1 - fee), rounded up to P1 (Direct and FB Marketplace fees default to 0%)
- Bulk price is rounded up to P1 and never below cost

## v1.2.0
New theme and app icon. Calculations and stored data are unchanged.

## v1.3.0
- Labor = minutes x hourly rate (per plate shared across pieces, plus per piece), plus optional fixed labor
- Design license cost per piece; monthly overhead spread over monthly print hours
- Price by markup or target margin
- Order quote: design/setup time, order packaging, rush fee
- Slicer screenshot upload removed; screenshots already saved are kept

## Data
Stored in this browser's IndexedDB, one row per record. v1.0.x data is copied on first run. Export JSON backups regularly; devices do not sync.
Do not roll back to v1.0.2 in the same browser: it cannot open the upgraded database.
Close other tabs of the old version before first opening v1.1.0.

## Sliced file import
Reads `.gcode.3mf` (Metadata/slice_info.config) or `.gcode` comments. Check the imported values against the slicer.
