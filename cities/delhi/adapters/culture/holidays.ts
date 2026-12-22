import { listedHolidays } from '@twinfile/feeds';
import { defineAdapter, localTime } from '../../../../server/src/core/adapter.ts';
import { CENTER, type CityEvent } from '../../../../shared/model.ts';

/**
 * Gazetted holidays for Central Government offices in Delhi / New Delhi.
 * Nager.Date does not publish IN. Dates follow the 2026 Delhi list and the DoPT 2027 office memorandum.
 * Islamic dates follow moon sighting.
 */
export default defineAdapter({
  id: 'us-holidays',
  intervalMs: 12 * 3600e3,
  async poll(ctx) {
    const now = Date.now(), out: CityEvent[] = [];
    for (const h of listedHolidays({ country: 'IN' })) {
      const start = localTime(`${h.date} 00:00`);
      if (!start) continue;
      const end = start + 864e5 - 1;
      if (end < now - 864e5 || start > now + 400 * 864e5) continue;
      out.push({
        id: 'us-holidays:' + h.date + ':' + h.name, kind: 'community', source: 'us-holidays', title: h.name,
        detail: 'Gazetted holiday for Central Government offices in Delhi.',
        lat: CENTER.lat, lon: CENTER.lon, t: now, start, end,
        severity: 0, basis: 'scheduled', url: h.citation.url,
        expires: end, props: { allDay: true },
      });
    }
    ctx.setEvents(out);
  },
});
