# Living Delhi

**A miniature Delhi that runs on the real city's live data, from India Gate to the Yamuna.** Aircraft at Indira Gandhi International, the weather at DEL and the air over the city move with the real city.

Part of [Living World](https://world.pja.fyi), a globe of places other people have built. Built on [Living Boston](https://github.com/RealMithrandir/living-boston).

**Build your own city:** [Start a city](docs/NEW_CITY.md). One folder holds the place; the worldwide bake builds its map from open data.

![India Gate, Rajpath and the Yamuna as a 3D miniature](docs/media/skyline.jpg)

| | |
|---|---|
| ![Central Delhi after dark](docs/media/night.jpg) | ![Indira Gandhi International Airport](docs/media/del.jpg) |
| ![India Gate and Kartavya Path](docs/media/india-gate.jpg) | ![Fog preview over central Delhi](docs/media/fog.jpg) |
| ![Qutub Minar in south Delhi](docs/media/qutub.jpg) | ![Connaught Place](docs/media/connaught.jpg) |
| ![Greater Delhi from the airport to the Yamuna](docs/media/whole.jpg) | ![The Yamuna along the east of the city](docs/media/yamuna.jpg) |

## What it does

- **A real place.** Buildings, streets, rail, India Gate, Old Delhi, the Yamuna, Qutub Minar and DEL come from OpenStreetMap, Overture Maps and open elevation tiles, baked for Delhi from the airport to the river.
- **Real motion.** Aircraft around Indira Gandhi International and vessels on the Yamuna come from the worldwide feeds. DTC buses appear when a Delhi Transport Stack key is set. Delhi Metro lines stay still: live vehicle positions are not published.
- **Real conditions.** Sun, moon, cloud, rain, fog, visibility and wind shape the scene. The 48-hour forecast and air quality follow the same live feeds. The weather is the METAR at VIDP, filled in by Open-Meteo.
- **A city that notices things.** Rules read across sources: heat, cold or gusts at DEL, poor air, a satellite fire detection, a gazetted holiday. Each note says whether it is observed and what it rests on.
- **Landmarks.** India Gate, the Red Fort, Jama Masjid, Humayun's Tomb, the Lotus Temple, Qutub Minar, Akshardham and Rashtrapati Bhavan are marked as venues. Satellite fire detections appear when a pass sees one inside the city. Safecast is watched and drawn only if a current local reading appears.
- **Also:** search, saved views, weather and time previews, playback, ambient mode, source health.

Every item shows its source, its age, and whether it is *observed, estimated, scheduled, historical* or *simulated*.

## Run it

Needs Node 22.12 or newer. Node 20.19 and later 20 releases also work.

```sh
git clone https://github.com/twinfile/living-delhi && cd living-delhi
npm install
npm run bake      # needs uv; builds the map from the northern India OSM extract
npm run build
npm start         # http://localhost:8787
```

`.env.example` already sets `CITY=delhi`. DTC live buses need `TSTACK_API_KEY`. `npm run dev` gives hot reload on port 5173.

The bake needs [uv](https://docs.astral.sh/uv/), several GB of disk, and a few minutes. All of it runs on Linux and macOS, and on Windows inside WSL.

**Deploy it** on a small server with Docker and Cloudflare: [docs/DEPLOY.md](docs/DEPLOY.md).

## How it works

```
 public sources ──► adapters ──► store ──► one shared stream ──► browser
                       │           ├──► rules ──► observations
                       │           └──► SQLite history
 OSM · Overture · elevation ──► bake ──► compressed tiles ──► browser
```

Three.js with hand-written shaders, one Node process, SQLite, server-sent events. Everything about this place is in `cities/delhi/`. `cities/boston/` and `cities/seattle/` stay as engine references. Details: [ARCHITECTURE.md](ARCHITECTURE.md), [writing an adapter](docs/ADAPTERS.md).

## Data

The records live in `cities/delhi/registry/` and `registry/engine.json`. Probe one with `CITY=delhi npm run probe -- '<id>' 10`.

Delhi feeds in use: weather at VIDP, the 48-hour forecast, CAMS air quality, worldwide FIRMS fire detections, a Safecast watch, NOAA space weather, Delhi gazetted holidays, and mapped landmarks. DTC buses wait for a Transport Stack key. NWS alerts, NEXRAD radar, AirNow monitors, USGS gauges and ACIS climate records cover the United States and stay off. SmartBike GBFS returned 404. A live Yamuna gauge at the Old Railway Bridge was not reachable as a machine feed.

Worldwide feeds: aircraft, ships, Open-Meteo, sky, earthquakes and iNaturalist.

Privacy: no named people, no 311 street addresses, no camera video.

## Other cities

A city is one folder, `cities/<id>/`. To start yours, follow [docs/NEW_CITY.md](docs/NEW_CITY.md). The engine default remains Boston when `CITY` is unset; this fork sets Delhi in `.env.example`, the Dockerfile and Compose.

Keep the OpenStreetMap attribution with the tiles. The default aircraft feed is for personal, non-commercial use.

About still shows **Built on Living Boston** and **Part of Living World**. That credit is how people find the other places.

## Using it

Drag to pan, right-drag to turn and tilt, scroll to zoom. On touch, pinch and twist. Click anything; double-click a vehicle to ride along.
`/` search · `L` layers · `P` places · `T` time and playback · `M` ambient · `H` hide interface · `?` about

## Known limits

- Building heights come from mapped values or from the kind of building. Trees, lit windows and some street detail are stylized.
- DTC live vehicles need a Delhi Transport Stack key. Static GTFS for buses and metro also needs that portal, so lines appear only after a zip is added to the bake.
- The Yamuna is drawn from the map. No live Old Railway Bridge gauge is wired.
- No NWS alerts, no NEXRAD radar, and no live Delhi Metro map.

## Development

`npm test` · `npm run typecheck` · `CITY=delhi npm run probe -- 'weather|air|firms|dtc' 20`

Code is [MIT](LICENSE). Data keeps its own licenses. Not affiliated with or endorsed by the Government of NCT of Delhi, DTC, DMRC or any data provider. Not for navigation or safety decisions.
