import { defineAdapter, localTime } from '../../../../server/src/core/adapter.ts';
import { CENTER, type CityEvent } from '../../../../shared/model.ts';

/**
 * Gazetted holidays for Central Government offices in Delhi / New Delhi.
 * Nager.Date does not publish IN. Dates follow the 2026 Delhi list and the DoPT 2027 office memorandum.
 * Islamic dates follow moon sighting.
 */
const DAYS: { date: string; title: string }[] = [
  { date: '2026-01-26', title: 'Republic Day' },
  { date: '2026-03-04', title: 'Holi' },
  { date: '2026-03-21', title: 'Id-ul-Fitr' },
  { date: '2026-03-26', title: 'Ram Navami' },
  { date: '2026-03-31', title: 'Mahavir Jayanti' },
  { date: '2026-04-03', title: 'Good Friday' },
  { date: '2026-05-01', title: 'Buddha Purnima' },
  { date: '2026-05-27', title: 'Id-ul-Zuha' },
  { date: '2026-06-26', title: 'Muharram' },
  { date: '2026-08-15', title: 'Independence Day' },
  { date: '2026-08-26', title: 'Milad-un-Nabi' },
  { date: '2026-09-04', title: 'Janmashtami' },
  { date: '2026-10-02', title: "Mahatma Gandhi's Birthday" },
  { date: '2026-10-20', title: 'Dussehra' },
  { date: '2026-11-08', title: 'Diwali' },
  { date: '2026-11-24', title: "Guru Nanak's Birthday" },
  { date: '2026-12-25', title: 'Christmas Day' },
  { date: '2027-01-26', title: 'Republic Day' },
  { date: '2027-03-10', title: 'Id-ul-Fitr' },
  { date: '2027-03-23', title: 'Holi' },
  { date: '2027-03-26', title: 'Good Friday' },
  { date: '2027-04-15', title: 'Ram Navami' },
  { date: '2027-04-19', title: 'Mahavir Jayanti' },
  { date: '2027-05-17', title: 'Id-ul-Zuha' },
  { date: '2027-05-20', title: 'Buddha Purnima' },
  { date: '2027-06-16', title: 'Muharram' },
  { date: '2027-08-15', title: 'Independence Day' },
  { date: '2027-08-15', title: 'Milad-un-Nabi' },
  { date: '2027-08-25', title: 'Janmashtami' },
  { date: '2027-10-02', title: "Mahatma Gandhi's Birthday" },
  { date: '2027-10-09', title: 'Dussehra' },
  { date: '2027-10-29', title: 'Diwali' },
  { date: '2027-11-14', title: "Guru Nanak's Birthday" },
  { date: '2027-12-25', title: 'Christmas Day' },
];

export default defineAdapter({
  id: 'us-holidays',
  intervalMs: 12 * 3600e3,
  async poll(ctx) {
    const now = Date.now(), out: CityEvent[] = [];
    for (const h of DAYS) {
      const start = localTime(`${h.date} 00:00`);
      if (!start) continue;
      const end = start + 864e5 - 1;
      if (end < now - 864e5 || start > now + 400 * 864e5) continue;
      out.push({
        id: 'us-holidays:' + h.date + ':' + h.title, kind: 'community', source: 'us-holidays', title: h.title,
        detail: 'Gazetted holiday for Central Government offices in Delhi.',
        lat: CENTER.lat, lon: CENTER.lon, t: now, start, end,
        severity: 0, basis: 'scheduled', url: 'https://dopt.gov.in/',
        expires: end, props: { allDay: true },
      });
    }
    ctx.setEvents(out);
  },
});
