export const FIRST_DAY_COUNT = 3;
const DAILY_COUNT = 2;
const LEGACY_TOTAL = 50;

export function localDay(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
}

export function releaseState(saved, today, total) {
  const start = Number.isInteger(saved?.start) ? saved.start : today;
  const previousCount = Number.isInteger(saved?.available) ? saved.available : FIRST_DAY_COUNT;
  const paceStart = Number.isInteger(saved?.paceStart) ? saved.paceStart : Math.max(start, today);
  const paceCount = Number.isInteger(saved?.paceCount) ? saved.paceCount :
    Math.max(previousCount, Math.min(LEGACY_TOTAL, FIRST_DAY_COUNT + Math.max(0, today - start)));
  const available = Math.min(total, Math.max(previousCount, paceCount + DAILY_COUNT * Math.max(0, today - paceStart)));
  const seen = Array.isArray(saved?.seen)
    ? [...new Set(saved.seen.filter((index) => Number.isInteger(index) && index >= 0 && index < available))].sort((a, b) => a - b)
    : [];
  return { start, paceStart, paceCount, available, seen };
}

export function daysUntil(release, today, index) {
  return Math.max(1, release.paceStart + Math.ceil((index + 1 - release.paceCount) / DAILY_COUNT) - today);
}

export function mergeRelease(left, right, today, total) {
  const a = releaseState(left ?? right, today, total);
  const b = releaseState(right ?? left, today, total);
  // Keep the schedule that opens future episodes first, without resetting either
  // device's calendar or taking back episodes that were already available.
  const score = ({ paceStart, paceCount }) => DAILY_COUNT * paceStart - paceCount;
  const pace = score(a) < score(b) || (score(a) === score(b) && a.paceStart <= b.paceStart) ? a : b;
  return releaseState({
    start: Math.min(a.start, b.start),
    paceStart: pace.paceStart,
    paceCount: pace.paceCount,
    available: Math.max(a.available, b.available),
    seen: [...a.seen, ...b.seen]
  }, today, total);
}

export function firstUnread(release) {
  for (let index = 0; index < release.available; index += 1) {
    if (!release.seen.includes(index)) return index;
  }
  return release.available - 1;
}
