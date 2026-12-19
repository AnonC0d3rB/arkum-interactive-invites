/**
 * Turns the hand-edited content file into the object the sections render.
 *
 *  1. resolves the event date (optionally rolling it forward for a showcase)
 *  2. derives story years and the RSVP deadline from that date
 *  3. fills {tokens}, so names, places and times are typed exactly once
 */

import { eventInstant, eventParts, formatDeadline } from './format.js';

const DAY = 86_400_000;
const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);

/**
 * With `rollForward`, a date that has passed moves on by whole years of 52
 * weeks. The weekday and the season stay right and the countdown never expires.
 */
export function resolveEvent(event, now = Date.now()) {
  if (!event.rollForward) return event;
  let resolved = event;
  for (let i = 0; i < 100 && eventInstant(resolved, event.endTime).getTime() < now; i++) {
    resolved = { ...resolved, date: isoDay(Date.parse(`${resolved.date}T00:00:00Z`) + 364 * DAY) };
  }
  return resolved;
}

function fill(value, tokens) {
  if (typeof value === 'string') return value.replace(/\{(\w+)\}/g, (all, key) => tokens[key] ?? all);
  if (Array.isArray(value)) return value.map((v) => fill(v, tokens));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, tokens)]));
  }
  return value;
}

export function prepare(content, now) {
  const event = resolveEvent(content.event, now);
  const year = Number(eventParts(event).year);
  const { couple, venue } = content;

  const w = fill(
    { ...content, event },
    {
      first: couple.first,
      second: couple.second,
      couple: `${couple.first} & ${couple.second}`,
      monogram: couple.monogram.join(' & '),
      venue: venue.name,
      town: venue.city,
      ceremonySpace: venue.ceremonySpace,
      receptionSpace: venue.receptionSpace,
      arrival: event.arrivalTime,
      ceremonyTime: event.ceremonyTime,
      receptionTime: event.receptionTime,
      dress: content.dressCode.style,
    },
  );

  w.story.milestones = w.story.milestones.map((m) => ({ ...m, year: m.year ?? String(year - m.yearsBefore) }));
  w.rsvp.deadlineText = formatDeadline(isoDay(Date.parse(`${event.date}T00:00:00Z`) - w.rsvp.deadlineDaysBefore * DAY));
  return w;
}
