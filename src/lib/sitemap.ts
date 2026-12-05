// src/lib/sitemap.ts — builds the list of every indexable URL straight from the database.
// Lists every page that exists: each state and city we cover, and every machine page for those cities.
import { builtInCities } from './city-list';
import { US_STATES, slugify, stateFromCode } from './us-states';

export const URLS_PER_SITEMAP = 10000; // Google's limit is 50,000; smaller files are quicker to fetch

export async function buildUrlList(db: D1Database): Promise<string[]> {
  const seg = encodeURIComponent;
  const [cities, combos] = await Promise.all([
    db
      .prepare("SELECT DISTINCT state, lower(replace(city, ' ', '-')) AS city FROM rental_yards ORDER BY state, city")
      .all<{ state: string; city: string }>(),
    db
      .prepare(
        `SELECT c.state AS state, c.city AS city, e.slug AS equipment
           FROM (SELECT DISTINCT state, lower(replace(city, ' ', '-')) AS city FROM rental_yards) c
           CROSS JOIN equipment_types e
          ORDER BY c.state, c.city, e.slug`,
      )
      .all<{ state: string; city: string; equipment: string }>(),
  ]);

  const urls: string[] = ['/', '/for-rental-companies'];
  for (const [, name] of US_STATES) urls.push(`/rentals/${slugify(name)}`); // every state page exists
  for (const { state, city } of cities.results) {
    const st = stateFromCode(state);
    if (st) urls.push(`/rentals/${st.slug}/${seg(city)}`);
  }
  for (const { state, city, equipment } of combos.results) {
    const st = stateFromCode(state);
    if (st) urls.push(`/rentals/${st.slug}/${seg(city)}/${equipment}`);
  }
  // Built-in cities (skip ones already listed from the database)
  const have = new Set([...cities.results].map((c) => `${c.state}/${c.city}`));
  const equip = await db.prepare('SELECT slug FROM equipment_types ORDER BY slug').all<{ slug: string }>();
  for (const [code] of US_STATES) {
    const st = stateFromCode(code);
    if (!st) continue;
    for (const c of builtInCities(code)) {
      if (have.has(`${code}/${c.slug}`)) continue;
      urls.push(`/rentals/${st.slug}/${seg(c.slug)}`);
      for (const e of equip.results) urls.push(`/rentals/${st.slug}/${seg(c.slug)}/${e.slug}`);
    }
  }
  return urls;
}

export const xmlEscape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
