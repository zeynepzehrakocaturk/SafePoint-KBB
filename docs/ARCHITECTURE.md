# Architecture

SafePoint KBB consists of a static browser interface and an Express server. Leaflet renders the map; browser modules manage location selection, distance calculations, panels, and earthquake data.

## Data flow

1. The browser loads the address hierarchy from the local API.
2. The user selects a district, neighborhood, and street.
3. The server checks the coordinate cache and queries Nominatim when needed.
4. Browser utilities compute Haversine distances and rank assembly areas.
5. The map and panels display nearby areas and earthquake information.

## Modules

| Path | Responsibility |
| --- | --- |
| `src/server/app.js` | Application factory, static serving, API mounting, and API 404 responses |
| `src/server/routes/api.routes.js` | Local data and geocoding endpoints |
| `src/server/services/csbmHierarchy.js` | Hierarchy access and persisted coordinate cache |
| `src/server/services/nominatim.js` | Address resolution, upstream request spacing, and in-memory cache |
| `public/js/app.js` | Frontend orchestration |
| `public/js/map/` | Map markers and interactions |
| `public/js/ui/` | Assembly area and earthquake panels |
| `public/js/utils/` | Geography, DOM, and date helpers |

## Bundled data

| File | Use |
| --- | --- |
| `data/acil-toplanma-alanlari.json` | Assembly area records |
| `data/kocaeli-csbm-hierarchy.json` | Main address hierarchy |
| `data/kocaeli-street-coordinates.json` | Cached street coordinates |
| `data/kocaeli-location-hierarchy.json` | Assembly-derived location reference |
| `data/kocaeli-osm-street-index.json` | OSM matching input for geocoding scripts |

Datasets are snapshots. Some assembly records lack source geometry; the interface generates approximate positions around district centers. Those positions affect distance rankings and must not be treated as verified emergency navigation.

## Development checks

Unit tests exercise geographic calculations and approximate coordinate handling. Local HTTP tests cover health, invalid requests, API 404 responses, and the homepage. Browser tests cover the existing user flow and depend on external services.

## Dataset maintenance

```bash
npm run build:csbm
npm run geocode:streets -- --district=İzmit
```

Generation scripts may contact upstream services and overwrite local dataset files. Normal startup uses the bundled files and does not require regeneration.
