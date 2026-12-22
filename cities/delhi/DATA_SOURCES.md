# Data sources

Generated 2026-12-22 16:15 UTC by `npm run registry` from the registry files. Do not edit by hand; edit the registry.

**28 sources investigated.** 16 integrated with no credentials, 4 integrated but waiting for a key, 0 baked into the city, 0 verified but not integrated, 0 restricted by terms or access, 8 unavailable, 0 rejected.

Classes: *live*, *near-real-time*, *scheduled*, *historical*, *static*, *simulated*. "Age" is how old the newest observation was when we last heard from the source. Full fields (endpoints, limits, licenses, caveats) are in the registry files and in the app under data sources.

## Waiting for a key

| Source | What it adds | To activate |
|---|---|---|
| DTC and cluster bus vehicle positions | GTFS-realtime vehicle positions | Register at https://delhi.transportstack.in and set TSTACK_API_KEY |
| Birds | JSON | EBIRD_API_KEY |
| AIS Stream | AIS position and static messages over websocket | AISSTREAM_API_KEY (free at aisstream.io) |
| AISHub data exchange | Latest vessel positions JSON | AISHUB_USERNAME (run and share an AIS receiver) |

## Integrated (15)

| Source | Provider | Class | State | Age | Response | License | Known limitations |
|---|---|---|---|---|---|---|---|
| [AQI, pollutants and UV](https://open-meteo.com/en/docs/air-quality-api) | CAMS via Open-Meteo | near-real-time | – | – | – | CAMS via Open-Meteo CC BY 4.0 | Model concentrations, not a CPCB monitor. CPCB station reads on data.gov.in need a key and are not used. |
| [Live aircraft positions (adsb.fi, fallback adsb.lol)](https://github.com/adsbfi/opendata) | adsb.fi / adsb.lol | live | – | – | ~0.2 s HTTP, position a… | adsb.fi: personal, non-commercial use, must cite and link a… | PIA, LADD, military, government, police, medical and unowned rotorcraft are withheld. Private aircraft carry a salted id and no registratio… |
| [Delhi gazetted holidays](https://dopt.gov.in/) | Government of India | scheduled | – | – | – | Public government holiday list | Islamic dates follow moon sighting. Restricted holidays are not shown. |
| [Delhi landmarks](https://www.openstreetmap.org/) | OpenStreetMap locations | static | – | – | – | Locations from OpenStreetMap (ODbL) | Points only. No live occupancy or ticket feed. |
| [Earthquakes](https://earthquake.usgs.gov/fdsnws/event/1/) | USGS | live | – | – | 0.29 s | US Government work, public domain | Small events can appear hours later, after review. |
| [FIRMS fire detections](https://firms.modaps.eosdis.nasa.gov/) | NASA FIRMS | near-real-time | – | – | – | NASA FIRMS public data; credit NASA FIRMS | Satellite hotspots, not confirmed fires. Low-confidence hits are dropped. |
| [Wildlife seen in the last 48 h](https://api.inaturalist.org/v2/docs/) | iNaturalist | near-real-time | – | – | 0.69 to 1.2 s | per observation, mostly CC BY-NC | People excluded by taxon. Positions rounded to 100 m, obscured ones to 0.1 degree and kept obscured. No observer names; photos only when CC… |
| [Safecast air](https://safecast.org/) | Safecast / Blues Airnote | near-real-time | – | – | – | Safecast ingest CC BY-NC; Airnote CC0 | Pins appear only when a PM reading inside the city is newer than 14 days. The public Safecast ingest dump ends in July 2024; recent devices… |
| [Safecast radiation](https://api.safecast.org/) | Safecast | live | – | – | – | CC0 | Pins appear only when a reading inside the city is recent. A city that rejects this source replaces the record. |
| [Asteroid close approaches](https://ssd-api.jpl.nasa.gov/doc/cad.html) | NASA JPL CNEOS | scheduled | – | – | 0.36 to 0.64 s | US Government work, public domain | Sizes are a range inferred from brightness. |
| [Kp, aurora, flares, solar wind](https://www.swpc.noaa.gov/products) | NOAA SWPC | live | – | – | – | US Government work, public domain | Aurora notices use the city's Kp threshold. Products may arrive as objects or as arrays of arrays. |
| [Moon, planets, meteor showers, eclipses](https://www.imo.net/) | Computed (Meeus; JPL approximate elemen… | scheduled | – | – | – | own computation | Moon 0.02 degree, planets a few arcminutes; planet magnitudes rough. |
| [Satellites overhead and ISS/Tiangong/Hubble passes](https://celestrak.org/NORAD/documentation/gp-data-formats.php) | CelesTrak + local SGP4 | live | – | – | 0.46 to 3.8 s | free, credit CelesTrak (as commonly published by the provid… | Basis is estimated. Near-Earth orbits only. Elements refreshed every 6 h (limit 1 per 2 h). Reboosts shift passes by seconds to minutes unt… |
| [Open Waters AIS](https://openwaters.io/api/ais/) | Open Waters | live | – | – | median 40 s, 90% under … | Free personal use, beta, no SLA. Volunteer-receiver data CC… | Depends on volunteer receivers near the harbor; one station supplies most positions. Aids to navigation and base stations are dropped. Boat… |
| [48 h forecast and 10 day history](https://open-meteo.com/en/docs) | Open-Meteo | scheduled | – | – | – | Open-Meteo CC BY 4.0 non-commercial | Forecast values are model output. US climate records are not used. |
| [Current weather at Indira Gandhi International](https://aviationweather.gov/data/api/) | aviationweather.gov + Open-Meteo | live | – | – | – | aviationweather.gov public METAR; Open-Meteo CC BY 4.0, non… | NWS station pages do not cover India. The newest METAR wins; Open-Meteo fills upper cloud, precipitation and fog. |

## Unavailable (8)

| Source | Provider | Tested | Why |
|---|---|---|---|
| [AirNow monitoring sites](https://docs.airnowapi.org/docs/HourlyDataFactSheet.pdf) | EPA AirNow | 2026-12-22: AirNow hourly files list US sites. Delhi bounds hold none. | The city adapter draws no AirNow pins. CPCB station reads need a data.gov.in key and are not used. |
| [Daily climate normals](https://www.rcc-acis.org/docs_webservices.html) | NOAA ACIS | 2026-12-22: ACIS is a US station service. The city file names no normals station. | Skipped. No public daily climate-normal series for VIDP is wired here. |
| [Delhi Metro vehicle positions](https://otd.delhi.gov.in/data/staticDMRC/) | Delhi Metro Rail Corporation | 2026-12-22: DMRC publishes static GTFS through Transport Stack with a key. No public metro vehicle-position URL is documented. Th… | Live metro trains stay off. Static lines appear only after a public zip is added to the bake. |
| [SmartBike docks](https://github.com/MobilityData/gbfs/blob/master/systems.csv) | SmartBike / Nextbike | 2026-12-22: GBFS discovery for nextbike_in returned HTTP 404. maps2.nextbike.net listed no Indian cities. | Skipped until a public station feed returns. Yulu is dockless and publishes no GBFS. |
| [Yamuna water level at the Old Railway Bridge](https://ffs.india-water.gov.in/) | Central Water Commission | 2026-12-22: CWC flood pages failed TLS from this machine. The NWDP Yamuna 2026 hourly table held only Juddo Dam in Uttarakhand, n… | Skipped until a documented live Delhi gauge series is reachable. Absolute Yamuna stage is not used as scene tide. |
| [NEXRAD composite frames](https://mesonet.agron.iastate.edu/ogc/) | Iowa Environmental Mesonet | 2026-12-22: NEXRAD composites stop at the United States. Delhi is outside that mosaic. | The radar layer stays empty. |
| [NWS local storm reports](https://mesonet.agron.iastate.edu/GIS/apps/rview/warnings.phtml) | Iowa Environmental Mesonet | 2026-12-22: The city file names no NWS storm offices, so the engine feed stays idle. | US spotter reports only. |
| [NWS watches, warnings and advisories](https://www.weather.gov/documentation/services-web-api) | National Weather Service | 2026-12-22: HTTP 400: point 28.613,77.230 is out of bounds for api.weather.gov. | No India Meteorological Department machine feed is wired here. |
