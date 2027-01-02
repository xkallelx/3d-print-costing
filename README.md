# 3D Print Costing

An offline-capable, installable Progressive Web App (PWA) for estimating 3D-print production costs and pricing in Philippine pesos.

## Included
- Step-by-step costing workflow (product details, reference images, slicer values, per-piece extras, summary)
- Filament costing by color/material and per-color price per kg
- Electricity and printer depreciation allocation across plate quantity
- Per-piece hardware, packaging and labor (labor entered for each costing)
- Suggested retail and configurable bulk discount brackets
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

## Cost model
- Filament = grams × price per kg ÷ 1000
- Electricity = print hours × (average printer watts ÷ 1000) × electricity rate per kWh
- Depreciation per hour = (purchase price − residual value) ÷ (useful life years × productive hours per year)
- Shared plate costs are divided by pieces produced on that plate.
- Hardware, packaging and labor are entered per finished piece.
- Suggested retail is currently 2× estimated unit cost, rounded up to the next ₱10. This is an editable design assumption in the source code; it is not a guaranteed market price.
- Bulk discounts are configurable in Settings; bulk prices round up to the next ₱1. Bulk prices are floored at unit production cost to avoid showing a loss before other business overhead.

## Important assumptions
The initial average printer power default is 150 W and should be replaced with a measured or manufacturer-supported average for your actual setup. Electricity cost is an estimate. The app does not yet use OCR to extract slicer values from screenshots; images are saved as references and values are entered manually. Data is stored in the current browser's IndexedDB (older local storage data is read on first run), so export JSON backups regularly. Local storage is not automatically synchronized between devices.

## Version
BETA v1.3.1. For each release, change VERSION in index.html and the header label, and the cache name in sw.js, so installed apps show the Update button.
