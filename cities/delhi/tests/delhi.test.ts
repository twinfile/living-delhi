import { describe, expect, it } from 'vitest';
import { loadAdapters, loadRegistry } from '../../../server/src/core/load.ts';
import { localTime } from '../../../server/src/core/adapter.ts';
import { Intelligence } from '../../../server/src/intel/engine.ts';
import { Store } from '../../../server/src/core/store.ts';
import { RULES } from '../rules.ts';

describe('time', () => {
  it('parses times in Delhi, which keeps UTC+5:30 all year', () => {
    expect(localTime('2026-11-30 19:05')).toBe(Date.parse('2026-11-30T19:05:00+05:30'));
    expect(localTime('2026-07-04T21:30:00')).toBe(Date.parse('2026-07-04T21:30:00+05:30'));
  });
});

describe('feeds', () => {
  it('does not load Boston, Dubai or Inglewood feed ids', async () => {
    const ids = (await loadAdapters()).map((a) => a.id);
    expect(ids.filter((id) => /boston|mbta|bluebikes|logan|kbos|dubai|careem|inglewood|culvercity|metro-bikes|caltrans/i.test(id))).toEqual([]);
    expect(ids).toEqual(expect.arrayContaining(['weather-now', 'weather-forecast', 'air-quality', 'radar', 'nws-alerts', 'dtc-buses', 'safecast', 'safecast-air', 'firms-fires', 'space-weather', 'us-holidays', 'venues']));
  });
  it('keeps DTC buses waiting for a Transport Stack key, and metro live vehicles off', async () => {
    const ad = await loadAdapters(), reg = loadRegistry();
    expect(ad.find((a) => a.id === 'dtc-buses')?.requires).toEqual(['TSTACK_API_KEY']);
    expect(reg.find((r) => r.id === 'dtc-buses')?.status).toBe('needs-key');
    expect(reg.find((r) => r.id === 'dmrc-gtfs-rt')?.status).toBe('unavailable');
    expect(reg.find((r) => r.id === 'nws-alerts')?.status).toBe('unavailable');
  });
  it('notices a strong geomagnetic storm and a holiday', () => {
    const now = Date.parse('2026-12-25T08:00:00Z'), s = new Store();
    s.setEnv({ key: 'aurora', value: { kp: 8 }, t: now, source: 'space-weather', basis: 'observed' });
    s.setEvents('us-holidays', '', [{ id: 'us-holidays:2026-12-25:Christmas Day', kind: 'community', source: 'us-holidays', title: 'Christmas Day', t: now, start: Date.parse('2026-12-24T18:30:00Z'), end: Date.parse('2026-12-25T18:29:59Z'), severity: 0, basis: 'scheduled', props: { allDay: true } }]);
    new Intelligence(s, null, RULES).tick(now);
    expect([...s.observations.values()].map((o) => o.id)).toEqual(expect.arrayContaining(['aurora', 'holiday:us-holidays:2026-12-25:Christmas Day']));
  });
});
