import { defineAdapter } from '../../../../server/src/core/adapter.ts';

const CHECKED = Date.parse('2026-12-22T12:00:00Z');
const VENUES = [
  { key: 'india-gate', name: 'India Gate', kind: 'landmark', lat: 28.6129, lon: 77.2295 },
  { key: 'red-fort', name: 'Red Fort', kind: 'landmark', lat: 28.6562, lon: 77.2410 },
  { key: 'jama-masjid', name: 'Jama Masjid', kind: 'landmark', lat: 28.6507, lon: 77.2334 },
  { key: 'humayun-tomb', name: "Humayun's Tomb", kind: 'landmark', lat: 28.5933, lon: 77.2507 },
  { key: 'lotus-temple', name: 'Lotus Temple', kind: 'landmark', lat: 28.5535, lon: 77.2588 },
  { key: 'qutub-minar', name: 'Qutub Minar', kind: 'landmark', lat: 28.5245, lon: 77.1855 },
  { key: 'akshardham', name: 'Akshardham', kind: 'landmark', lat: 28.6127, lon: 77.2773 },
  { key: 'rashtrapati-bhavan', name: 'Rashtrapati Bhavan', kind: 'landmark', lat: 28.6143, lon: 77.1994 },
];

/** Central Delhi, Old Delhi and South Delhi landmarks. Points are mapped locations. */
export default defineAdapter({
  id: 'venues',
  intervalMs: 24 * 3600e3,
  async poll(ctx) {
    ctx.setEntities(VENUES.map((v) => ({
      id: 'venues:' + v.key, kind: 'venue' as const, source: 'venues', label: v.name, lat: v.lat, lon: v.lon, t: CHECKED, basis: 'observed' as const,
      props: { venue: v.key, kind: v.kind },
    })));
  },
});
