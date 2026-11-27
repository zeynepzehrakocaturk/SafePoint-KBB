# API reference

The local base URL is `http://localhost:3000/api`. Endpoints return JSON. The street coordinate cache may be updated when an uncached address is resolved.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Service identity and current timestamp |
| GET | `/api/toplanma-alanlari` | Bundled assembly area records as GeoJSON |
| GET | `/api/location-hierarchy` | District, neighborhood, and street hierarchy |
| GET | `/api/street-location` | Cached or remotely resolved street coordinate |
| GET | `/api/geocode/search` | Cached, rate-limited Nominatim search proxy |
| GET | `/api/geocode/reverse` | Coordinate-to-address lookup |

Unknown paths under `/api` return a JSON response with status `404`.

## Street lookup

`GET /api/street-location` accepts:

| Parameter | Required | Description |
| --- | --- | --- |
| `ilce` | Yes | District name |
| `mahalle` | Yes | Neighborhood name |
| `cadde` | Yes | Street name from the hierarchy; `street` is an alias |

Example:

```bash
curl --get http://localhost:3000/api/street-location \
  --data-urlencode "ilce=İzmit" \
  --data-urlencode "mahalle=28 Haziran" \
  --data-urlencode "cadde=Alkan (Sokak)"
```

Successful responses include `lat`, `lng`, `source`, `displayName`, `exact`, and `cached`. The `exact` field distinguishes a resolved street from an approximate fallback; it is not a guarantee of survey-grade accuracy.

| Status | Meaning |
| --- | --- |
| `400` | Missing parameters or an address not present in the hierarchy |
| `404` | No suitable coordinate found |
| `502` | Invalid or unavailable upstream geocoding result |

## Geocoding proxy

Search accepts a free-text `q` or address components such as `street`, `suburb`, `county`, `city`, and `state`. The result limit is capped at 10. Reverse lookup requires `lat` and `lon` (`lng` is an alias).

The server spaces upstream requests and caches responses. These endpoints depend on Nominatim availability and coverage.

## Earthquake feed

Earthquake data is fetched by the browser from the third-party Kandilli endpoint configured in `public/js/config/constants.js`; it is not a local Express endpoint.

See the [main README](../README.md) for setup and data limitations.
