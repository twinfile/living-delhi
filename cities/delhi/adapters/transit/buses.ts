import { gtfsRoutes, vehiclePositions, type GtfsRoute } from '@twinfile/feeds';
import { defineAdapter } from '../../../../server/src/core/adapter.ts';
import { inBounds, type Entity } from '../../../../shared/model.ts';

const VEHICLES = 'https://dts-backend.transportstack.in/api/dataset/otd/get-file?agency=delhi-buses&category=realtime_gtfs&filename=VehiclePositions.pb';
const GTFS = 'https://dts-backend.transportstack.in/api/dataset/otd/download-file?agency=delhi-buses&category=static_gtfs&filename=delhi_buses_static_gtfs_v1.zip';

/** DTC and cluster buses. Delhi Transport Stack requires an API key, so the feed stays dormant until TSTACK_API_KEY is set. */
export default defineAdapter({
  id: 'dtc-buses',
  intervalMs: 15e3,
  staleAfterMs: 120e3,
  requires: ['TSTACK_API_KEY'],
  async poll(ctx) {
    const key = ctx.secret('TSTACK_API_KEY'); if (!key) throw new Error('TSTACK_API_KEY is missing');
    const headers = { 'x-api-key': key };
    const d = await vehiclePositions({ url: VEHICLES, timeoutMs: 12e3, headers }), now = Date.now();
    let routes = ctx.cacheGet<{ at: number; r: Record<string, GtfsRoute> }>('routes');
    if (!routes || now - routes.at > 24 * 3600e3) {
      const r = await gtfsRoutes({ url: GTFS, timeoutMs: 60e3, headers }).catch(() => undefined);
      routes = r ? { at: now, r } : { at: now - 23 * 3600e3, r: routes?.r ?? {} };
      ctx.cacheSet('routes', routes, 24 * 3600e3);
    }
    const out: Entity[] = [];
    for (const v of d.vehicles) {
      if (!v.vehicleId || !inBounds(v.lat, v.lon, 0.05)) continue;
      const t = v.t ?? d.t ?? now; if (now - t > 10 * 60e3) continue;
      const r = v.route ? routes.r[v.route] : undefined;
      const short = r?.short ?? v.route ?? '', name = r?.name || short;
      out.push({
        id: 'dtc-buses:' + v.vehicleId, kind: 'bus', source: 'dtc-buses', basis: 'observed', label: short || 'DTC',
        lat: v.lat, lon: v.lon, heading: v.bearing, speed: v.speed, t, expires: now + 90e3,
        props: { route: short || v.route, routeName: name || undefined, agency: 'DTC', vehicle: v.label ?? v.vehicleId, color: r?.color, trip: v.trip },
      });
    }
    ctx.setEntities(out);
  },
});
