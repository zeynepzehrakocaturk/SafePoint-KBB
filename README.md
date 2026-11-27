<h1 align="center">SafePoint KBB</h1>

<p align="center">
  A map-based disaster awareness application for Kocaeli, Türkiye.
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#development">Development</a> ·
  <a href="docs/API.md">API</a>
</p>

<p align="center">
  <img src="screenshots/dashboard.png" alt="SafePoint KBB dashboard with location controls and an interactive map" width="900">
</p>

## Overview

SafePoint KBB brings emergency assembly areas, address selection, and earthquake information into one interface. It was developed as a professional practice project at the Kocaeli Metropolitan Municipality Software Development Branch Directorate.

The frontend uses vanilla JavaScript and Leaflet. An Express API serves the application, local datasets, and cached address lookups. Repository documentation is in English; the application interface and address data are in Turkish.

## Features

| Area | Implementation |
| --- | --- |
| Address selection | District, neighborhood, and street selection using the bundled CSBM hierarchy |
| Interactive map | Leaflet with OpenStreetMap tiles |
| Nearby assembly areas | Up to three areas ranked by Haversine distance |
| Street lookup | Local coordinate cache with Nominatim fallback |
| Earthquake information | Third-party Kandilli feed, refreshed every 60 seconds |
| Navigation | Links to Google Maps directions |
| Responsive interface | Desktop and mobile layouts, keyboard controls, and status messages |

## Quick start

Use Node.js 22 or later, npm, and a modern browser.

```bash
git clone https://github.com/zeynepzehrakocaturk/SafePoint-KBB.git
cd SafePoint-KBB
npm ci
npm start
```

Open [http://localhost:3000](http://localhost:3000). The required datasets are bundled; rebuilding them is optional.

1. Select a district, neighborhood, and street.
2. Apply the selected location.
3. Review nearby assembly areas and earthquake markers.
4. Select an earthquake to open its details.

Internet access is needed for map tiles, external frontend assets, live earthquake data, and uncached geocoding.

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3000` | HTTP server port |
| `APP_URL` | `http://localhost:3000` | Base URL used by browser tests and screenshot scripts |

These variables are read from the process environment. For example:

```bash
# macOS / Linux
PORT=8080 npm start
```

```powershell
# Windows PowerShell
$env:PORT = "8080"
npm start
```

## Screenshots

<details>
<summary>View location selection, map details, and mobile layout</summary>

### Location selection

<img src="screenshots/location-panel.png" alt="District, neighborhood, and street selection" width="420">

### Assembly areas

<img src="screenshots/assembly-panel.png" alt="Nearby assembly areas and directions links" width="420">

### Earthquake details

<img src="screenshots/earthquake-modal.png" alt="Earthquake detail dialog and location map" width="600">

### Mobile layout

<img src="screenshots/mobile-view.png" alt="SafePoint KBB on a narrow mobile screen" width="320">

</details>

## Project structure

| Path | Responsibility |
| --- | --- |
| `server.js` | HTTP server entry point |
| `src/server/` | Express application, API routes, security headers, and geocoding services |
| `public/` | HTML, modular CSS, and browser JavaScript |
| `data/` | Assembly areas, address hierarchy, and coordinate caches |
| `scripts/` | Dataset generation, geocoding, and screenshot utilities |
| `tests/` | Unit, API, and browser tests |
| `docs/` | API and architecture documentation |
| `screenshots/` | Application screenshots |

## Development

```bash
# Unit and local API tests
npm test

# Browser test prerequisites
npx playwright install chromium

# Run with the application already started in another terminal
npm run test:e2e

# Capture screenshots with the application running
npm run screenshots
```

Browser tests depend on external map and earthquake services. They can fail when those services are unavailable.

Optional dataset maintenance:

```bash
npm run build:csbm
npm run geocode:streets -- --district=İzmit
```

These commands contact upstream services and update bundled data. They are not needed for normal startup. See the [architecture notes](docs/ARCHITECTURE.md) for data flow and the [API reference](docs/API.md) for endpoint details.

## Data sources and limitations

| Source | Use |
| --- | --- |
| AFAD Kocaeli | Bundled assembly area records |
| NVI-derived CSBM hierarchy | District, neighborhood, and street names |
| OpenStreetMap / Nominatim | Street coordinates and address lookups |
| Third-party Kandilli API | Earthquake feed |

This is an informational project, not an official emergency alert service. Some assembly areas lack source coordinates and use estimated positions; distance rankings involving those areas are approximate. Street lookups identify streets, not verified building entrances or safe routes. Follow official AFAD and municipal guidance during emergencies.

Bundled datasets are snapshots and are not automatically synchronized with their sources.

## License

Application source code is available under the [MIT License](LICENSE). Upstream data and map services retain their own attribution and usage requirements.
