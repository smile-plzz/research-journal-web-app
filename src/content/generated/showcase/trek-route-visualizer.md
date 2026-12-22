# Trek Route Visualizer

> Turn a batch of geotagged photos or GPX files into an animated 3D map of your trek, entirely in the browser with zero backend and complete privacy.

[![MapLibre GL JS](https://img.shields.io/badge/MapLibre-3D%20Terrain-blue)](https://maplibre.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Zero Backend](https://img.shields.io/badge/Backend-None%20(100%25%20Client--Side)-green)](#privacy--data-handling)

---

## Highlights

- 🏔️ **3D Terrain Cartography**: Renders mountain trails over global 3D elevation terrain using MapLibre GL JS and AWS Open Data Terrarium elevation tiles.
- 🎨 **Map Appearance & Atmospheric Lighting**:
  - **4 Basemap Themes**: High-Res Satellite, Apple Minimal Dark, Alpine Topo & Contours, Warm Clay Minimal.
  - **4 Sun & Shadow Modes**: Golden Hour Sunset, Alpine Morning Dawn, High Noon Clear Sky, Midnight Neon Glow.
  - **Custom Trail Accents**: Apple Orange, Alpine Cyan, Trail Lime, Hot Coral, Deep Violet, with adjustable line width ($2\text{px}$–$8\text{px}$) and waypoint density.
- 📍 **Waypoint & Photo Selection Drawer**:
  - Slide-over inspector to individually view, search, and toggle any photo or waypoint on/off.
  - "Merge Burst Shots (<1m)" toggle vs "Keep All Geotagged Photos", clarifying photo count transparency.
  - Zero-latency in-memory distance and elevation recalculations.
  - Quick crosshair fly-to on the 3D map for any coordinate.
- 🎬 **Export Studio** (Camera · Playback · Overlays · Elevation · Appearance · Output):
  - Presets **Minimal**, **Telemetry** and **Cinematic**; edit any of them and save your version (kept in this browser only).
  - Overlays with visibility, corner position, scale and opacity: telemetry (row / grid / column, 14 fields), title and subtitle, brand, compass, progress bar, waypoint labels; font, colours, panel opacity, corner radius and shadow.
  - Elevation strip, card or sparkline with gradient colouring, completed section, extrema and waypoint ticks.
  - Story cards: intro (title, subtitle, location, date) and closing card (completion stats, custom message).
  - 5 s–180 s, 30/60 FPS, 720p/1080p, 16:9, 9:16 and 1:1. The map is re-framed for the chosen aspect instead of being cropped.
  - Deterministic frames: frame *n* always shows media time *n*/fps, and the recorder stays paused while a frame renders, so clip length matches the settings (within ~2 % in Chrome).
- 🎥 **Six Camera Modes**: Follow, Cinematic Flyover, Route Overview, Top-down, Orbit and Dynamic Zoom, with pitch, zoom, bearing offset, follow distance, look-ahead, smoothing and transition controls.
- ⏱️ **Two Playback Modes**: *Cinematic* moves at a uniform pace along the trail; *Recorded time* follows the timestamps, with long stops kept, compressed or skipped (multi-day routes included). Missing, duplicate and out-of-order timestamps are repaired and flagged as estimates.
- 📊 **Live Telemetry**: elapsed and recorded time, distance, remaining, elevation (DEM / GPS / interpolated is labelled), gain/loss, max/min, current and moving-average speed, gradient, progress and coordinates. Values that cannot be measured show "—" instead of being invented.
- 📈 **Elevation Analytics**: gradient-coloured profile with completed / remaining sections, summit and lowest point markers, steepest ascent and descent, average and max gradient.
- 🏷️ **Named Waypoints**: rename, describe and categorise (start, end, summit, camp, checkpoint, viewpoint) any waypoint; separate map and video label switches; label density, size, colours and priority. GPX `<wpt>` names and types are imported and exported; original file names and GPX metadata are kept untouched alongside your edits.
- 🛡️ **Privacy Trailhead Trim**: Mask sensitive start and end coordinates ($0$ to $2,000\text{m}$) before sharing.
- 📅 **Multi-Day Stage Segmentation**: Automatic overnight rest detection ($\ge 6\text{h}$) with isolated day telemetry tabs. Drop several GPX files (one per day) and they are joined in order.
- 📥 **Clean GPX 1.1 Export**: Download elevation-enriched tracks as standardized GPX 1.1 XML.
- 🔒 **100% Client-Side Privacy**: Only photo metadata headers (GPS & timestamp) are read. Photos are never decoded, displayed, or uploaded to any server.
- ⌨️ **Keyboard Shortcuts**: `Space` play/pause, `←`/`→` scrub (hold `Shift` for bigger steps), `Home`/`End` jump.
- ⚡ **Instant Sample Route**: Try the complete experience in one click with the built-in Matterhorn Alpine Ascent route.

---

## Quick Start

### Prerequisites
- Node.js (v18+)
- npm or pnpm

### Development
```bash
git clone https://github.com/smile-plzz/trek-route-visualizer-web-app.git
cd trek-route-visualizer-web-app
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

### Testing
```bash
npm run test
```

---

## Privacy & Data Handling

1. **All processing happens in the browser**: Zero server uploads, zero cookies. The only thing written to local storage is Export Studio presets you choose to save (layout and style settings, never coordinates or photos).
2. **Never read image pixels**: Only coordinates, altitudes, timestamps, and filenames are parsed from EXIF headers.
3. **External requests**: Only basemap tiles (Esri / Carto / OpenTopoMap), AWS Terrarium elevation tiles and the Google Fonts stylesheet are fetched. Tile requests reveal the map area being viewed to the tile provider, as with any web map; your files and coordinates are never sent anywhere.
4. **Privacy Trim guarantee**: no coordinate inside a trimmed zone appears in the map, stats, GPX export or video, even on sparse routes.

---

## Live

https://trek-route-visualizer.vercel.app/ — deployed automatically by Vercel on every push to `master`.

## Browser Support

Viewing works in any WebGL-capable browser. Video export needs `MediaRecorder` + `canvas.captureStream` (current Chrome, Edge, Firefox, Safari 14.1+). Chrome/Edge produce MP4; Firefox produces WebM. Frame-locked recording needs `CanvasCaptureMediaStreamTrack.requestFrame` (Chrome, Edge, Firefox); other browsers fall back to real-time capture. Keep the tab visible while recording.

---

## License

MIT © 2026 Ismail
